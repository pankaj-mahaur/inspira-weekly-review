import assert from "node:assert/strict";
import { test } from "node:test";
import { readEssay, readSession, readTasks } from "./forms.ts";

function form(...fields: [string, string][]) {
  const data = new FormData();
  fields.forEach(([name, value]) => data.append(name, value));
  return data;
}

test("reads every task that has a title", () => {
  const tasks = readTasks(
    form(
      ["title", " New draft "],
      ["dueOn", "2027-01-08"],
      ["waitingOn", "Student"],
      ["title", ""],
      ["dueOn", ""],
      ["waitingOn", "Student"],
      ["title", "Send feedback"],
      ["dueOn", ""],
      ["waitingOn", "Me"],
    ),
  );

  assert.deepEqual(tasks, [
    { title: "New draft", dueOn: "2027-01-08", waitingOn: "Student" },
    { title: "Send feedback", dueOn: null, waitingOn: "Me" },
  ]);
});

const session: [string, string][] = [
  ["date", "2026-12-25"],
  ["time", "14:30"],
  ["type", "Check-in"],
  ["status", "Held"],
];

test("reads a session, with or without notes", () => {
  const read = { startsAt: "2026-12-25 14:30", type: "Check-in", status: "Held" };

  assert.deepEqual(readSession(form(...session)), { ...read, notes: null });
  assert.deepEqual(readSession(form(...session, ["notes", " Went well. "])), {
    ...read,
    notes: "Went well.",
  });
});

test("refuses values that our forms never send", () => {
  for (const date of ["soon", "Dec 25 2026", "2026-13-25", "9999-12-31"]) {
    assert.throws(() => readSession(form(["date", date], ...session.slice(1))));
  }
  assert.throws(() => readSession(form(...session.slice(0, 3), ["status", "Maybe"])));
});

test("refuses an essay of more than 10,000 characters", () => {
  const essay = (text: string) => readEssay(form(["text", text]));
  assert.equal(essay("a".repeat(10_000)).length, 10_000);
  assert.throws(() => essay("a".repeat(10_001)));
});

test("counts the end of a line as one character, like the field in the browser", () => {
  const lines = "a\r\n".repeat(4_999);
  assert.equal(readEssay(form(["text", `${lines}aa`])), `${lines}aa`);
});
