import type { DatabaseSync } from "node:sqlite";
import { insert } from "@/lib/db/insert";
import { appliedStudents } from "@/lib/db/sample-data/applied";
import { decisionStudents } from "@/lib/db/sample-data/decisions";
import { sampleEssays } from "@/lib/db/sample-data/essays";
import { interviewStudents } from "@/lib/db/sample-data/interviews";
import { mcatPrepStudents } from "@/lib/db/sample-data/mcat-prep";
import { pausedStudents } from "@/lib/db/sample-data/paused";
import { writingStudents } from "@/lib/db/sample-data/writing";

const sampleStudents = [
  ...mcatPrepStudents,
  ...writingStudents,
  ...appliedStudents,
  ...interviewStudents,
  ...decisionStudents,
  ...pausedStudents,
];

export function addSampleStudents(db: DatabaseSync) {
  db.exec("BEGIN");
  for (const { tasks, sessions, schools, notes = [], ...student } of sampleStudents) {
    const studentId = student.id;
    insert(db, "students", student);
    tasks.forEach((task) => insert(db, "tasks", { studentId, ...task }));
    sessions.forEach((session) => insert(db, "sessions", { studentId, ...session }));
    schools.forEach((school) => insert(db, "schools", { studentId, ...school }));
    notes.forEach((note) => insert(db, "notes", { studentId, ...note }));
  }
  sampleEssays.forEach((essay) => insert(db, "essays", essay));
  db.exec("COMMIT");
}
