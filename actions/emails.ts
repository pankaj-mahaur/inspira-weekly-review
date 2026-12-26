"use server";

import { today } from "@/lib/dates";
import { saveNewEmail } from "@/lib/db/emails";
import { showChanges } from "@/lib/show-changes";
import type { EmailDraft } from "@/lib/types";

export async function saveEmail(studentId: number, draft: EmailDraft) {
  const subject = draft.subject.trim();
  const text = draft.text.trim();
  if (!subject || !text) return;
  await saveNewEmail({ studentId, writtenOn: today(), subject, text });
  showChanges();
}
