"use server";

import {
  removeActivity,
  removeStatement,
  saveActivity,
  saveNewActivity,
  saveNewestStatement,
} from "@/lib/db/applications";
import { readActivity, readStatement } from "@/lib/forms";
import { showChanges } from "@/lib/show-changes";

export async function saveStatement(studentId: number, form: FormData) {
  await saveNewestStatement({ studentId, ...readStatement(form) });
  showChanges();
  return "statement";
}

export async function deleteStatement(studentId: number) {
  await removeStatement(studentId);
  showChanges();
  return "application";
}

export async function addActivity(studentId: number, form: FormData) {
  const activity = readActivity(form);
  if (!activity.title) return "application";
  const id = await saveNewActivity(studentId, activity);
  showChanges();
  return `activity-${id}`;
}

export async function editActivity(activityId: number, form: FormData) {
  const activity = readActivity(form);
  if (activity.title) await saveActivity(activityId, activity);
  showChanges();
  return `activity-${activityId}`;
}

export async function deleteActivity(activityId: number) {
  await removeActivity(activityId);
  showChanges();
  return "application";
}
