import assert from "node:assert/strict";
import { test } from "node:test";
import type { Task } from "@/lib/types";
import { checkStudents } from "./checks.ts";
import { bookedSession, student, task } from "./records-for-tests.ts";
import { reasonToRemind, reminderEmail } from "./reminder-email.ts";

// In the tests today is Dec 25, 2026. See records-for-tests.ts.

test("lists what is open for the student, not what the counselor owes", () => {
  const link = reminderEmail(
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

  assert.ok(link.startsWith("mailto:test@example.com?subject=Your%20open%20tasks&body="));
  assert.deepEqual(decodeURIComponent(link.split("&body=")[1]).split("\r\n"), [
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
  const link = decodeURIComponent(reminderEmail(student({ sessions: [bookedSession] })));
  assert.ok(link.includes("subject=Checking in"));
  assert.ok(link.includes("Nothing is due from you right now."));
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
