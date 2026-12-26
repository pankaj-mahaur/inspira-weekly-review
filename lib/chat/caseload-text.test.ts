import assert from "node:assert/strict";
import { test } from "node:test";
import { checkStudents } from "../checks.ts";
import { bookedSession, email, school, student, task } from "../records-for-tests.ts";
import { caseloadText } from "./caseload-text.ts";

// In the tests today is Dec 25, 2026. See records-for-tests.ts.

const maya = student({
  name: "Maya",
  tasks: [
    task({ title: "Essay", dueOn: "2026-12-16", waitingOn: "Student" }),
    task({ title: "Old draft", dueOn: "2026-12-10", doneOn: "2026-12-11" }),
  ],
});
const daniel = student({
  name: "Daniel",
  tasks: [task({ title: "Feedback", dueOn: "2026-12-22", waitingOn: "Me" })],
});
const reviewed = student({ name: "Priya", reviewedOn: "2026-12-22" });

const text = caseloadText(checkStudents([reviewed, daniel, maya]));

test("starts with the students to review, in the order of the app", () => {
  assert.match(text, /^Today is Friday, Dec 25, 2026\./);
  assert.match(text, /2 of 3 are not reviewed yet\. The first 5 of them:\n1\. Maya: .*\n2\. Daniel: .*\n\n/);
});

test("lists what the counselor owes and what is coming up", () => {
  assert.match(text, /1 open:\n1\. Daniel: task: Feedback, due Dec 22 \(3 days ago\)/);
  assert.match(text, /3 dates, .*:\n1\. .*Session, Check-in, Dec 29 \(in 4 days\)/);
});

test("says so when a list is empty", () => {
  assert.match(caseloadText(checkStudents([reviewed])), /0 of 1 are not reviewed yet\. The first 5 of them:\nNothing/);
});

test("says which interviews ahead have no mock interview", () => {
  const schools = [school({ name: "Rush", interviewOn: "2027-01-07" })];
  const past = [school({ name: "Drexel", interviewOn: "2026-12-01" })];
  const mock = { ...bookedSession, type: "Mock interview" as const };
  const text = caseloadText(
    checkStudents([
      student({ name: "Fatima", schools, sessions: [mock] }),
      student({ name: "Jordan", schools: [...past, school({ interviewOn: "2027-01-06" })] }),
    ]),
  );

  assert.match(text, /2 dates:\n1\. Jordan: .*, no mock interview yet\n2\. Fatima: Rush, .*, mock interview held or booked/);
});

test("leaves out finished tasks and email addresses", () => {
  assert.doesNotMatch(text, /Old draft|@/);
});

test("says when a detail is not recorded", () => {
  assert.match(text, /No email recorded/);
  assert.match(text, /GPA: not recorded from the student, not recorded official/);
});

test("gives the counselor's own notes, but not the texts of emails", () => {
  const notes = [{ id: 3, studentId: 1, writtenOn: "2026-12-16", text: "Call after 4 PM." }];
  const record = student({ notes, emails: [email({ text: "Hi Test, any news?" })] });
  const text = caseloadText(checkStudents([record]));

  assert.match(text, /Counselor's note, Dec 16 \(9 days ago\): Call after 4 PM\./);
  assert.match(text, /Last email Dec 25, today/);
  assert.doesNotMatch(text, /any news/);
});

test("gives the notes and the time of a session", () => {
  const sessions = [{ ...bookedSession, notes: "Bring the essay" }];
  assert.match(
    caseloadText(checkStudents([student({ sessions })])),
    /Booked session: Check-in, Dec 29 \(in 4 days\) at 2:00 PM\. Note: Bring the essay/,
  );
});
