import { getDb } from "@/lib/db/connection";
import type { Statement } from "@/lib/types";

/** Takes the place of the earlier draft, because only the newest one is kept. */
export async function saveNewestStatement(statement: Statement) {
  const db = await getDb();
  db.prepare(
    `REPLACE INTO statements (studentId, draft, status, text, feedback)
     VALUES (:studentId, :draft, :status, :text, :feedback)`,
  ).run(statement);
}

export async function removeStatement(studentId: number) {
  const db = await getDb();
  db.prepare("DELETE FROM statements WHERE studentId = ?").run(studentId);
}
