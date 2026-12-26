"use server";

import { refresh } from "next/cache";
import { TODAY } from "@/lib/dates";
import { addTasks, removeTask, saveDoneOn, saveTask } from "@/lib/db/tasks";
import { readTasks } from "@/lib/forms";

export async function addTask(studentId: number, form: FormData) {
  const [id] = await addTasks(studentId, readTasks(form));
  refresh();
  return `task-${id}`;
}

export async function editTask(taskId: number, form: FormData) {
  const [task] = readTasks(form);
  if (task) await saveTask(taskId, task);
  refresh();
  return `task-${taskId}`;
}

export async function deleteTask(taskId: number) {
  await removeTask(taskId);
  refresh();
  return "tasks";
}

export async function setTaskDone(taskId: number, isDone: boolean) {
  await saveDoneOn(taskId, isDone ? TODAY : null);
  refresh();
}
