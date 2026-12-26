import assert from "node:assert/strict";
import { test } from "node:test";
import { readActivity, readSession, readStatement, readTasks } from "./forms.ts";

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
  assert.throws(() => readSession(form(["date", "soon"], ...session.slice(1))));
  assert.throws(() => readSession(form(...session.slice(0, 3), ["status", "Maybe"])));
});

test("reads a statement and counts a line break once", () => {
  const statement = form(
    ["draft", "2"],
    ["status", "In progress"],
    ["text", " One.\r\nTwo. "],
    ["feedback", ""],
  );
  assert.deepEqual(readStatement(statement), {
    draft: 2,
    status: "In progress",
    text: "One.\nTwo.",
    feedback: null,
  });
  assert.throws(() => readStatement(form(["draft", "0"], ["status", "Ready"])));
});

test("reads an activity, with or without the tick", () => {
  const fields: [string, string][] = [
    ["title", " Food pantry "],
    ["status", "Ready"],
  ];
  const read = { title: "Food pantry", status: "Ready", text: null, feedback: null };

  assert.deepEqual(readActivity(form(...fields)), { ...read, isMostMeaningful: 0 });
  assert.deepEqual(readActivity(form(...fields, ["isMostMeaningful", "on"])), {
    ...read,
    isMostMeaningful: 1,
  });
});
