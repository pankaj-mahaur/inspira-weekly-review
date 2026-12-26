import { getDb } from "@/lib/db/connection";
import type {
  Activity,
  Email,
  Note,
  School,
  Session,
  Statement,
  Student,
  StudentRecord,
  Task,
} from "@/lib/types";

export async function listStudents(): Promise<StudentRecord[]> {
  const db = await getDb();
  const students = db.prepare("SELECT * FROM students ORDER BY name").all() as Student[];
  const tasks = db.prepare("SELECT * FROM tasks").all() as Task[];
  const sessions = db.prepare("SELECT * FROM sessions").all() as Session[];
  const schools = db.prepare("SELECT * FROM schools").all() as School[];
  const notes = db.prepare("SELECT * FROM notes ORDER BY id DESC").all() as Note[];
  const emails = db.prepare("SELECT * FROM emails ORDER BY id DESC").all() as Email[];
  const statements = db.prepare("SELECT * FROM statements").all() as Statement[];
  // By status, so "In progress" comes before "Ready".
  const activities = db
    .prepare("SELECT * FROM activities ORDER BY status, id")
    .all() as Activity[];

  return students.map((student) => ({
    ...student,
    tasks: tasks.filter(({ studentId }) => studentId === student.id),
    sessions: sessions.filter(({ studentId }) => studentId === student.id),
    schools: schools.filter(({ studentId }) => studentId === student.id),
    notes: notes.filter(({ studentId }) => studentId === student.id),
    emails: emails.filter(({ studentId }) => studentId === student.id),
    statement: statements.find(({ studentId }) => studentId === student.id),
    activities: activities.filter(({ studentId }) => studentId === student.id),
  }));
}

export async function getStudent(id: number) {
  const students = await listStudents();
  return students.find((student) => student.id === id);
}

export async function saveReviewedOn(id: number, date: string | null) {
  const db = await getDb();
  db.prepare("UPDATE students SET reviewedOn = ? WHERE id = ?").run(date, id);
}
