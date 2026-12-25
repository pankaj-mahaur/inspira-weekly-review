"use server";

import { refresh } from "next/cache";
import { TODAY } from "@/lib/dates";
import { saveDoneOn } from "@/lib/db/tasks";

export async function setTaskDone(taskId: number, isDone: boolean) {
  await saveDoneOn(taskId, isDone ? TODAY : null);
  refresh();
}
