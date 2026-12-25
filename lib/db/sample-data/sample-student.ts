import type { School, Session, Student, Task } from "@/lib/types";

/** One student with their records. The database adds the ids of the tasks, sessions and schools. */
export type SampleStudent = Student & {
  tasks: Omit<Task, "id" | "studentId">[];
  sessions: Omit<Session, "id" | "studentId">[];
  schools: Omit<School, "id" | "studentId">[];
};
