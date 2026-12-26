"use server";

import {
  addSession,
  removeSession,
  saveResult,
  saveSession,
} from "@/lib/db/sessions";
import { addTasks } from "@/lib/db/tasks";
import { readResult, readSession, readTasks } from "@/lib/forms";
import { showChanges } from "@/lib/show-changes";

export async function logNewSession(studentId: number, form: FormData) {
  const id = await addSession(studentId, readSession(form));
  await addTasks(studentId, readTasks(form));
  showChanges();
  return `session-${id}`;
}

export async function logBookedSession(
  studentId: number,
  sessionId: number,
  form: FormData,
) {
  await saveResult(sessionId, readResult(form));
  await addTasks(studentId, readTasks(form));
  showChanges();
  return `session-${sessionId}`;
}

export async function editSession(sessionId: number, form: FormData) {
  await saveSession(sessionId, readSession(form));
  showChanges();
  return `session-${sessionId}`;
}

export async function deleteSession(sessionId: number) {
  await removeSession(sessionId);
  showChanges();
  return "sessions";
}
