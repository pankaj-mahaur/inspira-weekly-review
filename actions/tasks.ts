"use server";

import { today } from "@/lib/dates";
import { addTasks, removeTask, saveDoneOn, saveTask } from "@/lib/db/tasks";
import { readTasks } from "@/lib/forms";
import { showChanges } from "@/lib/show-changes";

export async function addTask(studentId: number, form: FormData) {
  const [id] = await addTasks(studentId, readTasks(form));
  showChanges();
  return `task-${id}`;
}

export async function editTask(taskId: number, form: FormData) {
  const [task] = readTasks(form);
  if (task) await saveTask(taskId, task);
  showChanges();
  return `task-${taskId}`;
}

export async function deleteTask(taskId: number) {
  await removeTask(taskId);
  showChanges();
  return "tasks";
}

export async function setTaskDone(taskId: number, isDone: boolean) {
  await saveDoneOn(taskId, isDone ? today() : null);
  showChanges();
}
