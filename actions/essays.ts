"use server";

import { saveFeedback, saveNewDraft } from "@/lib/db/essays";
import { readEssay, readText } from "@/lib/forms";
import { showChanges } from "@/lib/show-changes";

export async function addDraft(studentId: number, form: FormData) {
  const text = readEssay(form);
  if (text) await saveNewDraft(studentId, text);
  showChanges();
  return "essay";
}

export async function giveFeedback(studentId: number, form: FormData) {
  const status = form.has("isReady") ? "Ready" : "In progress";
  await saveFeedback(studentId, readText(form, "feedback") || null, status);
  showChanges();
  return "essay";
}
