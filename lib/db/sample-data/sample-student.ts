import type { Note, School, Session, Student, Task } from "@/lib/types";

/** One student with their records. The database adds the ids of everything but the student. */
export type SampleStudent = Student & {
  tasks: Omit<Task, "id" | "studentId">[];
  sessions: Omit<Session, "id" | "studentId">[];
  schools: Omit<School, "id" | "studentId">[];
  /** The oldest first. */
  notes?: Omit<Note, "id" | "studentId">[];
};
