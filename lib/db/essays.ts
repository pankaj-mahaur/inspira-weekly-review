import { getDb } from "@/lib/db/connection";
import type { Essay } from "@/lib/types";

/** Takes the place of the draft before it, and of the feedback on that draft. */
export async function saveNewDraft(studentId: number, text: string) {
  const db = await getDb();
  db.prepare(
    `INSERT INTO essays (studentId, draft, status, text)
     VALUES (?, 1, 'In progress', ?)
     ON CONFLICT (studentId) DO UPDATE
     SET draft = draft + 1, status = 'In progress', text = excluded.text, feedback = NULL`,
  ).run(studentId, text);
}

export async function saveFeedback(
  studentId: number,
  feedback: string | null,
  status: Essay["status"],
) {
  const db = await getDb();
  db.prepare("UPDATE essays SET feedback = ?, status = ? WHERE studentId = ?").run(
    feedback,
    status,
    studentId,
  );
}
