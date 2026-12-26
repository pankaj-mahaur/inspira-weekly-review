import assert from "node:assert/strict";
import { test } from "node:test";
import { checkStudents } from "./checks.ts";
import { bookedSession, school, student, task } from "./records-for-tests.ts";
import { comingUp, nextDate } from "./upcoming.ts";

// In the tests today is Dec 25, 2026. See records-for-tests.ts.

const tasks = [
  task({ id: 1, dueOn: "2026-12-20" }),
  task({ id: 2, dueOn: "2026-12-27", doneOn: "2026-12-23" }),
  task({ id: 3, dueOn: "2027-01-10" }),
];

test("picks the first open date from today on", () => {
  assert.equal(nextDate(student({ tasks }))?.anchor, "task-3");

  const schools = [school({ interviewOn: "2027-01-06" })];
  assert.equal(nextDate(student({ tasks, schools }))?.anchor, "school-3");
});

test("counts the MCAT only while the student prepares for it", () => {
  const mcatDate = "2027-01-02";
  assert.equal(nextDate(student({ stage: "MCAT prep", mcatDate }))?.text, "MCAT");
  assert.equal(nextDate(student({ stage: "Writing", mcatDate })), undefined);
});

test("a paused student has no next date", () => {
  assert.equal(nextDate(student({ stage: "Paused", tasks })), undefined);
});

test("coming up shows the next 7 days in order, without tasks", () => {
  const first = student({
    tasks: [
      task({ id: 1, title: "Deposit", kind: "Deadline", dueOn: "2027-01-01" }),
      task({ id: 2, title: "Secondary", kind: "Deadline", dueOn: "2027-01-02" }),
      task({ id: 3, title: "Essay", dueOn: "2026-12-28" }),
    ],
  });
  const second = student({
    sessions: [{ ...bookedSession, type: "Planning", startsAt: "2026-12-29 09:00" }],
  });

  assert.deepEqual(
    comingUp(checkStudents([first, second])).map(({ text }) => text),
    ["Planning", "Check-in", "Deposit"],
  );
});
