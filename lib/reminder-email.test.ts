import assert from "node:assert/strict";
import { test } from "node:test";
import type { Task } from "@/lib/types";
import { checkStudents } from "./checks.ts";
import { bookedSession, email, student, task } from "./records-for-tests.ts";
import {
  feedbackDraft,
  lastEmail,
  reasonToRemind,
  reminderDraft,
} from "./reminder-email.ts";

// In the tests today is Dec 25, 2026. See records-for-tests.ts.

test("lists what is open for the student, not what the counselor owes", () => {
  const { subject, text } = reminderDraft(
    student({
      name: "Ana Lucia Torres",
      sessions: [],
      tasks: [
        task({ title: "Essay", dueOn: "2026-12-16" }),
        task({ title: "Letter", dueOn: "2027-01-05", waitingOn: "Letter writer" }),
        task({ title: "Feedback", waitingOn: "Me" }),
        task({ title: "School list", doneOn: "2026-12-20" }),
      ],
    }),
  );

  assert.equal(subject, "Your open tasks");
  assert.deepEqual(text.split("\n"), [
    "Hi Ana Lucia,",
    "",
    "A quick reminder of what is still open:",
    "",
    "- Essay, 9 days late (due Dec 16)",
    "- Letter, due Jan 5, in 11 days",
    "",
    "We have no session booked yet. Which day suits you?",
    "",
    "Reply to this email if anything is unclear.",
  ]);
});

test("checks in when nothing is open", () => {
  const { subject, text } = reminderDraft(student({ sessions: [bookedSession] }));
  assert.equal(subject, "Checking in");
  assert.match(text, /Nothing is due from you right now\./);
});

test("knows the last email, also from before emails were kept", () => {
  const emails = [email({ writtenOn: "2026-12-24" }), email({ writtenOn: "2026-12-20" })];
  assert.equal(lastEmail(student()), "No email recorded");
  assert.equal(lastEmail(student({ lastReminderOn: "2026-12-18" })), "Last email Dec 18, 7 days ago");
  assert.equal(lastEmail(student({ lastReminderOn: "2026-12-18", emails })), "Last email Dec 24, 1 day ago");
});

test("reminds about late tasks and close deadlines, not what the counselor owes", () => {
  const reasonFor = (changes: Partial<Task>) => {
    const [checked] = checkStudents([student({ tasks: [task(changes)] })]);
    return reasonToRemind(checked)?.text;
  };

  assert.equal(reasonFor({ dueOn: "2026-12-16" }), "Essay 9 days late (due Dec 16)");
  assert.equal(
    reasonFor({ kind: "Deadline", dueOn: "2026-12-31" }),
    "Essay due in 6 days (Dec 31)",
  );
  assert.equal(reasonFor({ dueOn: "2026-12-31" }), undefined);
  assert.equal(reasonFor({ dueOn: "2026-12-16", waitingOn: "Me" }), undefined);
});

test("puts the feedback on a statement into an email", () => {
  const { text } = feedbackDraft("Ana Lucia Torres", {
    studentId: 1,
    draft: 2,
    status: "In progress",
    text: null,
    feedback: "Shorten the ending.",
  });
  assert.equal(
    text,
    [
      "Hi Ana Lucia,",
      "My feedback on draft 2 of your personal statement:",
      "Shorten the ending.",
      "Reply to this email if anything is unclear.",
    ].join("\n\n"),
  );
});
