import type { StudentRecord } from "@/lib/types";
import { daysFromToday } from "./dates.ts";

/** The next task, interview or MCAT. Sessions have their own column. */
export function nextDate({ stage, mcatDate, tasks, schools }: StudentRecord) {
  if (stage === "Paused") return undefined;

  const dates = [
    ...tasks.flatMap(({ id, title, dueOn, doneOn }) =>
      dueOn && !doneOn ? [{ date: dueOn, text: title, anchor: `task-${id}` }] : [],
    ),
    ...schools.flatMap(({ id, name, interviewOn }) =>
      interviewOn
        ? [{ date: interviewOn, text: `Interview at ${name}`, anchor: `school-${id}` }]
        : [],
    ),
  ];
  if (stage === "MCAT prep" && mcatDate) {
    dates.push({ date: mcatDate, text: "MCAT", anchor: "profile" });
  }

  return dates
    .filter(({ date }) => daysFromToday(date) >= 0)
    .sort((a, b) => a.date.localeCompare(b.date))
    .at(0);
}
