import type { StudentRecord } from "@/lib/types";
import { compareDates } from "./dates.ts";

type HistoryRow = {
  date: string;
  title: string;
  /** The place on the page that has the details, such as "task-12". */
  anchor?: string;
};

/** What happened with a student, newest first. */
export function findHistory({ lastReminderOn, sessions, tasks }: StudentRecord) {
  const rows: HistoryRow[] = [];

  if (lastReminderOn) rows.push({ date: lastReminderOn, title: "Email reminder" });
  for (const { id, startsAt, type, status } of sessions) {
    if (status === "Booked") continue;
    rows.push({
      date: startsAt.slice(0, 10),
      title: `${type} ${status.toLowerCase()}`,
      anchor: `session-${id}`,
    });
  }
  for (const { id, title, doneOn } of tasks) {
    if (doneOn) rows.push({ date: doneOn, title: `Done: ${title}`, anchor: `task-${id}` });
  }

  return rows.sort((a, b) => compareDates(b.date, a.date));
}
