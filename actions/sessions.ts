"use server";

import { refresh } from "next/cache";
import { addSession, saveResult } from "@/lib/db/sessions";
import { addTasks } from "@/lib/db/tasks";
import { readResult, readSession, readTasks } from "@/lib/forms";

export async function logNewSession(studentId: number, form: FormData) {
  const id = await addSession(studentId, readSession(form));
  await addTasks(studentId, readTasks(form));
  refresh();
  return `session-${id}`;
}

export async function logBookedSession(
  studentId: number,
  sessionId: number,
  form: FormData,
) {
  await saveResult(sessionId, readResult(form));
  await addTasks(studentId, readTasks(form));
  refresh();
  return `session-${sessionId}`;
}
