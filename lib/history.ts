import type { StudentRecord } from "@/lib/types";
import { compareDates } from "./dates.ts";

export type HistoryRow = {
  key: string;
  date: string;
  title: string;
  /** The place on the page that has the details, such as "task-12". */
  anchor?: string;
  /** What an email said. */
  text?: string;
};

/** What happened with a student, newest first. */
export function findHistory(student: StudentRecord) {
  const { emails, lastReminderOn, sessions, tasks } = student;
  const rows: HistoryRow[] = [];

  for (const { id, writtenOn, subject, text } of emails) {
    rows.push({ key: `email-${id}`, date: writtenOn, title: `Email: ${subject}`, text });
  }
  if (lastReminderOn) {
    rows.push({ key: "reminder", date: lastReminderOn, title: "Email reminder" });
  }
  for (const { id, startsAt, type, status } of sessions) {
    if (status === "Booked") continue;
    const anchor = `session-${id}`;
    const title = `${type} ${status.toLowerCase()}`;
    rows.push({ key: anchor, date: startsAt.slice(0, 10), title, anchor });
  }
  for (const { id, title, doneOn } of tasks) {
    const anchor = `task-${id}`;
    if (doneOn) rows.push({ key: anchor, date: doneOn, title: `Done: ${title}`, anchor });
  }

  // Rows of one day keep the order from above.
  return rows.sort((a, b) => compareDates(b.date, a.date));
}
