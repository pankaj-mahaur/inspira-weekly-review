import { getDb } from "@/lib/db/connection";
import { insert } from "@/lib/db/insert";
import type { Email } from "@/lib/types";

/** The same email twice on one day is a second click, not a second email. */
export async function saveNewEmail(email: Omit<Email, "id">) {
  const db = await getDb();
  const isSaved = db
    .prepare(
      "SELECT 1 FROM emails WHERE studentId = ? AND writtenOn = ? AND subject = ? AND text = ?",
    )
    .get(email.studentId, email.writtenOn, email.subject, email.text);
  if (!isSaved) insert(db, "emails", email);
}
