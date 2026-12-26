import assert from "node:assert/strict";
import { test } from "node:test";
import { findHistory } from "./history.ts";
import { bookedSession, session, student, task } from "./records-for-tests.ts";

test("shows what happened, newest first", () => {
  const record = student({
    lastReminderOn: "2026-12-10",
    sessions: [
      session({ id: 1, startsAt: "2026-12-01 16:00", type: "Planning" }),
      session({ id: 2, startsAt: "2026-12-17 16:00", type: "Check-in", status: "Missed" }),
    ],
    tasks: [task({ id: 7, title: "School list", doneOn: "2026-12-12" })],
  });

  assert.deepEqual(findHistory(record), [
    { date: "2026-12-17", title: "Check-in missed", anchor: "session-2" },
    { date: "2026-12-12", title: "Done: School list", anchor: "task-7" },
    { date: "2026-12-10", title: "Email reminder" },
    { date: "2026-12-01", title: "Planning held", anchor: "session-1" },
  ]);
});

test("leaves out what is still ahead", () => {
  const record = student({ sessions: [bookedSession], tasks: [task({})] });
  assert.deepEqual(findHistory(record), []);
});
