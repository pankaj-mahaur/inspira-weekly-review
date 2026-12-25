import type { CheckedStudent } from "@/lib/checks";
import type { StudentRecord } from "@/lib/types";
import { compareDates, daysFromToday } from "./dates.ts";

type UpcomingDate = {
  /** A date, or a date and time for a session. */
  date: string;
  kind: "Session" | "Interview" | "MCAT" | "Deadline" | "Task";
  text: string;
  anchor: string;
};

function upcomingDates(student: StudentRecord): UpcomingDate[] {
  const { stage, mcatDate, tasks, sessions, schools } = student;
  const dates: UpcomingDate[] = [];

  for (const { id, title, kind, dueOn, doneOn } of tasks) {
    if (dueOn && !doneOn) {
      dates.push({ date: dueOn, kind, text: title, anchor: `task-${id}` });
    }
  }
  for (const { id, type, status, startsAt } of sessions) {
    if (status === "Booked") {
      const anchor = `session-${id}`;
      dates.push({ date: startsAt, kind: "Session", text: type, anchor });
    }
  }
  for (const { id, name, interviewOn } of schools) {
    if (interviewOn) {
      const text = `Interview at ${name}`;
      const anchor = `school-${id}`;
      dates.push({ date: interviewOn, kind: "Interview", text, anchor });
    }
  }
  if (stage === "MCAT prep" && mcatDate) {
    dates.push({ date: mcatDate, kind: "MCAT", text: "MCAT", anchor: "profile" });
  }

  return dates
    .filter(({ date }) => daysFromToday(date) >= 0)
    .sort((a, b) => compareDates(a.date, b.date));
}

/** Leaves out sessions, because they have their own column. */
export function nextDate(student: StudentRecord) {
  if (student.stage === "Paused") return undefined;
  return upcomingDates(student).find(({ kind }) => kind !== "Session");
}

/** The next 7 days. Leaves out tasks, because their dates can move. */
export function comingUp(students: CheckedStudent[]) {
  return students
    .flatMap((student) => upcomingDates(student).map((item) => ({ ...item, student })))
    .filter(({ date, kind }) => kind !== "Task" && daysFromToday(date) <= 7)
    .sort((a, b) => compareDates(a.date, b.date));
}
