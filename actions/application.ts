"use server";

import { removeStatement, saveNewestStatement } from "@/lib/db/applications";
import { readStatement } from "@/lib/forms";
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
