import type { Student, StudentRecord, Task } from "@/lib/types";
import { compareDates, daysFromToday } from "./dates.ts";

export type Todo = Task & { student: Student };

/** Everything the counselor owes, the first due date first. */
export function findTodos(students: StudentRecord[]): Todo[] {
  return students
    .flatMap((student) => student.tasks.map((task) => ({ ...task, student })))
    .filter(({ waitingOn, doneOn }) => waitingOn === "Me" && !doneOn)
    .sort((a, b) => compareDates(a.dueOn, b.dueOn));
}

export function isLate({ dueOn }: Task) {
  return dueOn !== null && daysFromToday(dueOn) < 0;
}
