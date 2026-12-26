import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { mock, test } from "node:test";
import { insert } from "./insert.ts";
import { moveSampleDates } from "./move-sample-dates.ts";
import { createTables } from "./schema.ts";

mock.timers.enable({ apis: ["Date"] });
const setToday = (date: string) => mock.timers.setTime(Date.parse(`${date}T17:00Z`));

function emptyDatabase() {
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys = OFF");
  db.exec(createTables);
  return db;
}

type NewRow = { id?: number; startsAt?: string; status?: string; dueOn?: string };

const addTask = (db: DatabaseSync, row: NewRow) =>
  insert(db, "tasks", { studentId: 1, title: "Essay", kind: "Task", waitingOn: "Student", ...row });
const addSession = (db: DatabaseSync, row: NewRow) =>
  insert(db, "sessions", { studentId: 1, type: "Check-in", status: "Booked", ...row });
const dates = (db: DatabaseSync, column: string, table: string) =>
  db.prepare(`SELECT ${column} AS date FROM ${table} ORDER BY id`).all().map(({ date }) => date);

test("leaves the dates alone in the first week", () => {
  const db = emptyDatabase();
  addTask(db, { dueOn: "2026-12-30" });
  setToday("2026-12-31");
  moveSampleDates(db);
  assert.deepEqual(dates(db, "dueOn", "tasks"), ["2026-12-30"]);
});

test("moves the sample by whole weeks, and only once", () => {
  const db = emptyDatabase();
  addTask(db, { dueOn: "2026-12-30" });
  addTask(db, {});
  addSession(db, { startsAt: "2026-12-29 17:30" });
  setToday("2027-01-01");
  moveSampleDates(db);
  moveSampleDates(db);
  assert.deepEqual(dates(db, "dueOn", "tasks"), ["2027-01-06", null]);
  assert.deepEqual(dates(db, "startsAt", "sessions"), ["2027-01-05 17:30"]);
});

test("catches up after a long time", () => {
  const db = emptyDatabase();
  addSession(db, { startsAt: "2026-12-29 17:30" });
  setToday("2027-01-01");
  moveSampleDates(db);
  setToday("2027-01-29");
  moveSampleDates(db);
  assert.deepEqual(dates(db, "startsAt", "sessions"), ["2027-02-02 17:30"]);
});

test("keeps what is done in the past", () => {
  const db = emptyDatabase();
  addSession(db, { startsAt: "2026-12-10 17:00", status: "Held" });
  addSession(db, { startsAt: "2026-12-29 17:30", status: "Held" });
  setToday("2027-01-01");
  moveSampleDates(db);
  assert.deepEqual(dates(db, "startsAt", "sessions"), [
    "2026-12-17 17:00",
    "2026-12-29 17:30",
  ]);
});

test("does not touch what people added", () => {
  const db = emptyDatabase();
  addTask(db, { id: 46, dueOn: "2027-01-04" });
  addSession(db, { id: 69, startsAt: "2027-01-05 10:00" });
  setToday("2027-01-01");
  moveSampleDates(db);
  assert.deepEqual(dates(db, "dueOn", "tasks"), ["2027-01-04"]);
  assert.deepEqual(dates(db, "startsAt", "sessions"), ["2027-01-05 10:00"]);
});
