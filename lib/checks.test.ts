import assert from "node:assert/strict";
import { test } from "node:test";
import type { Session, StudentRecord, Task } from "@/lib/types";
import { checkStudents, findReasons } from "./checks.ts";
import { bookedSession, school, session, student, task } from "./records-for-tests.ts";

// In the tests today is Dec 25, 2026. See records-for-tests.ts.

/** The reasons as "group: text", which is what the counselor reads. */
const reasonsFor = (changes: Partial<StudentRecord>) =>
  findReasons(student(changes)).map(({ group, text }) => `${group}: ${text}`);

test("a student with nothing wrong has no reasons", () => {
  assert.deepEqual(reasonsFor({}), []);
});

test("1. a deadline is flagged from 14 days before", () => {
  const deadline = (dueOn: string) =>
    reasonsFor({ tasks: [task({ kind: "Deadline", dueOn })] });

  assert.deepEqual(deadline("2027-01-09"), []);
  assert.deepEqual(deadline("2027-01-08"), [
    "Needs attention: Essay due in 14 days (Jan 8)",
  ]);
  assert.deepEqual(deadline("2026-12-25"), [
    "Needs attention: Essay due today (Dec 25)",
  ]);
  assert.deepEqual(deadline("2026-12-24"), [
    "Needs attention: Essay: deadline passed 1 day ago (Dec 24)",
  ]);
});

test("2. a late student task needs attention after 7 days", () => {
  const late = (dueOn: string) => reasonsFor({ tasks: [task({ dueOn })] });

  assert.deepEqual(late("2026-12-25"), []);
  assert.deepEqual(late("2026-12-19"), [
    "Check soon: Essay 6 days late (due Dec 19)",
  ]);
  assert.deepEqual(late("2026-12-18"), [
    "Needs attention: Essay 7 days late (due Dec 18)",
  ]);
});

test("2. a late letter is not something the counselor owes", () => {
  const letter = task({ waitingOn: "Letter writer", dueOn: "2026-12-21" });
  assert.deepEqual(reasonsFor({ tasks: [letter] }), [
    "Check soon: Essay 4 days late (due Dec 21)",
  ]);
});

test("3. a task the counselor owes needs attention as soon as it is late", () => {
  const owed = task({ waitingOn: "Me", dueOn: "2026-12-24" });
  assert.deepEqual(reasonsFor({ tasks: [owed] }), [
    "Needs attention: You owe: Essay, 1 day late",
  ]);
});

test("a finished task is never flagged", () => {
  const done = task({ dueOn: "2026-12-01", doneOn: "2026-12-20" });
  assert.deepEqual(reasonsFor({ tasks: [done] }), []);
});

test("4. an interview in the next 14 days is flagged", () => {
  const interview = (interviewOn: string) =>
    reasonsFor({ schools: [school({ status: "Interview", interviewOn })] });

  assert.deepEqual(interview("2026-12-24"), []);
  assert.deepEqual(interview("2027-01-08"), [
    "Needs attention: Interview at Creighton in 14 days, no mock interview",
  ]);
  assert.deepEqual(interview("2027-01-09"), []);
});

test("4. a mock interview clears it, unless it was missed", () => {
  const schools = [school({ status: "Interview", interviewOn: "2027-01-06" })];
  const withMock = (status: Session["status"]) => {
    const mock = session({ type: "Mock interview", status });
    return reasonsFor({ schools, sessions: [bookedSession, mock] });
  };

  assert.deepEqual(withMock("Held"), []);
  assert.deepEqual(withMock("Booked"), []);
  assert.equal(withMock("Missed").length, 1);
});

test("4. a mock after the interview does not help", () => {
  const schools = [school({ status: "Interview", interviewOn: "2027-01-06" })];
  const mock = session({ type: "Mock interview", startsAt: "2027-01-20 10:00", status: "Booked" });
  assert.equal(reasonsFor({ schools, sessions: [mock] }).length, 1);
});

test("5. no contact is flagged only when nothing is booked", () => {
  const held = session({ startsAt: "2026-12-04 10:00" });
  const missed = session({ startsAt: "2026-12-17 16:00", status: "Missed" });

  assert.deepEqual(reasonsFor({ sessions: [held] }), [
    "Check soon: Last met 21 days ago, nothing booked",
  ]);
  assert.deepEqual(reasonsFor({ sessions: [missed, held] }), [
    "Needs attention: Missed the Dec 17 session, nothing booked",
  ]);
  assert.deepEqual(reasonsFor({ sessions: [] }), [
    "Check soon: No sessions yet, nothing booked",
  ]);
  assert.deepEqual(
    reasonsFor({ sessions: [session({ startsAt: "2026-12-05 10:00" })] }),
    [],
  );
  assert.deepEqual(reasonsFor({ sessions: [missed, bookedSession] }), []);
  assert.deepEqual(reasonsFor({ sessions: [], stage: "Decisions" }), []);
});

test("6. an applicant with no interviews since Nov 1 is flagged", () => {
  const applied = { stage: "Applied", startYear: 2027 } as const;

  const rejected = school({ status: "Not accepted" });

  assert.deepEqual(reasonsFor({ ...applied, schools: [school({}), rejected] }), [
    "Check soon: No interviews recorded from 2 schools",
  ]);
  assert.deepEqual(
    reasonsFor({ ...applied, schools: [school({}), school({ status: "Interview" })] }),
    [],
  );
});

test("7. an MCAT within 28 days, or with no date, is flagged", () => {
  const mcat = (mcatDate: string | null) =>
    reasonsFor({ stage: "MCAT prep", mcatDate });

  assert.deepEqual(mcat(null), ["Check soon: No MCAT date recorded"]);
  assert.deepEqual(mcat("2027-01-15"), [
    "Check soon: MCAT in 21 days. Last day to change it: Jan 5",
  ]);
  assert.equal(mcat("2027-01-22").length, 1);
  assert.deepEqual(mcat("2027-01-23"), []);
  assert.deepEqual(mcat("2026-12-24"), []);
});

test("a paused student is never flagged", () => {
  const tasks = [task({ dueOn: "2026-12-01" })];
  assert.deepEqual(reasonsFor({ stage: "Paused", tasks }), []);
});

test("students are sorted by group, then by the earliest date", () => {
  const flagged = (name: string, changes: Partial<Task>) =>
    student({ name, tasks: [task(changes)] });

  const sorted = checkStudents([
    student({ name: "Nothing flagged" }),
    flagged("A little late", { dueOn: "2026-12-22" }),
    flagged("Deadline soon", { dueOn: "2026-12-31", kind: "Deadline" }),
    flagged("Very late", { dueOn: "2026-12-16" }),
  ]);

  assert.deepEqual(
    sorted.map(({ name }) => name),
    ["Very late", "Deadline soon", "A little late", "Nothing flagged"],
  );
});

test("reasons are sorted the same way and point to the item behind them", () => {
  const reasons = findReasons(
    student({
      stage: "Applied",
      startYear: 2027,
      schools: [school({})],
      sessions: [session({ startsAt: "2026-11-20 10:00" })],
      tasks: [
        task({ id: 8, dueOn: "2026-12-31", kind: "Deadline" }),
        task({ id: 9, dueOn: "2026-12-16" }),
      ],
    }),
  );

  assert.deepEqual(
    reasons.map(({ anchor }) => anchor),
    ["task-9", "task-8", "session-5", "schools"],
  );
});
