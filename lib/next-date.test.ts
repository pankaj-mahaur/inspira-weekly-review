import assert from "node:assert/strict";
import { test } from "node:test";
import { nextDate } from "./next-date.ts";
import { school, student, task } from "./records-for-tests.ts";

// Today is always Dec 25, 2026.

const tasks = [
  task({ id: 1, dueOn: "2026-12-20" }),
  task({ id: 2, dueOn: "2026-12-27", doneOn: "2026-12-23" }),
  task({ id: 3, dueOn: "2027-01-10" }),
];

test("picks the first open date from today on", () => {
  assert.equal(nextDate(student({ tasks }))?.anchor, "task-3");

  const schools = [school({ interviewOn: "2027-01-06" })];
  assert.deepEqual(nextDate(student({ tasks, schools })), {
    date: "2027-01-06",
    text: "Interview at Creighton",
    anchor: "school-3",
  });
});

test("counts the MCAT only while the student prepares for it", () => {
  const mcatDate = "2027-01-02";
  assert.equal(nextDate(student({ stage: "MCAT prep", mcatDate }))?.text, "MCAT");
  assert.equal(nextDate(student({ stage: "Writing", mcatDate })), undefined);
});

test("a paused student has no next date", () => {
  assert.equal(nextDate(student({ stage: "Paused", tasks })), undefined);
});
