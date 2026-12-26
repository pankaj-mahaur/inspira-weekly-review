import assert from "node:assert/strict";
import { test } from "node:test";
import { findHistory } from "./history.ts";
import { bookedSession, email, session, student, task } from "./records-for-tests.ts";

test("shows what happened, newest first", () => {
  const record = student({
    lastReminderOn: "2026-12-10",
    emails: [email({ id: 4, writtenOn: "2026-12-20", subject: "Next call", text: "Hi" })],
    sessions: [
      session({ id: 1, startsAt: "2026-12-01 16:00", type: "Planning" }),
      session({ id: 2, startsAt: "2026-12-17 16:00", type: "Check-in", status: "Missed" }),
    ],
    tasks: [task({ id: 7, title: "School list", doneOn: "2026-12-12" })],
  });

  assert.deepEqual(findHistory(record), [
    { key: "email-4", date: "2026-12-20", title: "Email: Next call", text: "Hi" },
    { key: "session-2", date: "2026-12-17", title: "Check-in missed", anchor: "session-2" },
    { key: "task-7", date: "2026-12-12", title: "Done: School list", anchor: "task-7" },
    { key: "reminder", date: "2026-12-10", title: "Email reminder" },
    { key: "session-1", date: "2026-12-01", title: "Planning held", anchor: "session-1" },
  ]);
});

test("puts the emails of a day first, the latest on top", () => {
  const record = student({
    emails: [email({ id: 9 }), email({ id: 8 })],
    sessions: [session({ id: 5, startsAt: "2026-12-25 09:00" })],
    tasks: [task({ id: 7, doneOn: "2026-12-25" })],
  });
  const keys = findHistory(record).map(({ key }) => key);
  assert.deepEqual(keys, ["email-9", "email-8", "session-5", "task-7"]);
});

test("leaves out what is still ahead", () => {
  const record = student({ sessions: [bookedSession], tasks: [task({})] });
  assert.deepEqual(findHistory(record), []);
});
