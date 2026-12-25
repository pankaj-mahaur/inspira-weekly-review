import type { DatabaseSync, SQLInputValue } from "node:sqlite";
import { appliedStudents } from "./sample-data/applied";
import { decisionStudents } from "./sample-data/decisions";
import { interviewStudents } from "./sample-data/interviews";
import { mcatPrepStudents } from "./sample-data/mcat-prep";
import { pausedStudents } from "./sample-data/paused";
import { writingStudents } from "./sample-data/writing";

const sampleStudents = [
  ...mcatPrepStudents,
  ...writingStudents,
  ...appliedStudents,
  ...interviewStudents,
  ...decisionStudents,
  ...pausedStudents,
];

function insert(
  db: DatabaseSync,
  table: string,
  row: Record<string, SQLInputValue>,
) {
  const columns = Object.keys(row);
  const values = columns.map((column) => `:${column}`);
  db.prepare(
    `INSERT INTO ${table} (${columns.join(", ")}) VALUES (${values.join(", ")})`,
  ).run(row);
}

export function addSampleStudents(db: DatabaseSync) {
  db.exec("BEGIN");
  for (const { tasks, sessions, schools, ...student } of sampleStudents) {
    const studentId = student.id;
    insert(db, "students", student);
    tasks.forEach((task) => insert(db, "tasks", { studentId, ...task }));
    sessions.forEach((session) => insert(db, "sessions", { studentId, ...session }));
    schools.forEach((school) => insert(db, "schools", { studentId, ...school }));
  }
  db.exec("COMMIT");
}
