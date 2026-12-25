"use server";

import { refresh } from "next/cache";
import { TODAY } from "@/lib/dates";
import { addTasks, saveDoneOn } from "@/lib/db/tasks";
import { readTasks } from "@/lib/forms";

export async function addTask(studentId: number, form: FormData) {
  const [id] = await addTasks(studentId, readTasks(form));
  refresh();
  return `task-${id}`;
}

export async function setTaskDone(taskId: number, isDone: boolean) {
  await saveDoneOn(taskId, isDone ? TODAY : null);
  refresh();
}
