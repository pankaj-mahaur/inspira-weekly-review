import { getDb } from "@/lib/db/connection";
import { findReview } from "@/lib/db/essay-reviews";
import type {
  Email,
  Essay,
  Note,
  School,
  Session,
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
  const essays = db.prepare("SELECT * FROM essays").all() as Essay[];

  return students.map((student) => ({
    ...student,
    tasks: tasks.filter(({ studentId }) => studentId === student.id),
    sessions: sessions.filter(({ studentId }) => studentId === student.id),
    schools: schools.filter(({ studentId }) => studentId === student.id),
    notes: notes.filter(({ studentId }) => studentId === student.id),
    emails: emails.filter(({ studentId }) => studentId === student.id),
    essay: essays.find(({ studentId }) => studentId === student.id),
  }));
}

/** With the AI review of the essay, which only the student's own page shows. */
export async function getStudent(id: number) {
  const students = await listStudents();
  const student = students.find((student) => student.id === id);
  if (!student?.essay) return student;

  const review = findReview(await getDb(), student.essay);
  return { ...student, essay: { ...student.essay, review } };
}

export async function saveReviewedOn(id: number, date: string | null) {
  const db = await getDb();
  db.prepare("UPDATE students SET reviewedOn = ? WHERE id = ?").run(date, id);
}
