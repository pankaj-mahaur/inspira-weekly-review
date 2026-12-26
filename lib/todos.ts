import type { CheckedStudent } from "@/lib/checks";
import type { Task } from "@/lib/types";
import { compareDates, daysFromToday, today } from "./dates.ts";

export type Todo = Task & { student: CheckedStudent };

/** What the counselor owes, first due date first. Keeps what was done today, to undo it. */
export function findTodos(students: CheckedStudent[]): Todo[] {
  return students
    .flatMap((student) => student.tasks.map((task) => ({ ...task, student })))
    .filter(({ waitingOn, doneOn }) => waitingOn === "Me" && (!doneOn || doneOn === today()))
    .sort((a, b) => compareDates(a.dueOn, b.dueOn));
}

export function isLate({ dueOn }: Task) {
  return dueOn !== null && daysFromToday(dueOn) < 0;
}
