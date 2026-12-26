import { getDb } from "@/lib/db/connection";
import { insert } from "@/lib/db/insert";
import type { NewActivity } from "@/lib/forms";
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

export async function saveNewActivity(studentId: number, activity: NewActivity) {
  const db = await getDb();
  return insert(db, "activities", { studentId, ...activity });
}

export async function saveActivity(id: number, activity: NewActivity) {
  const db = await getDb();
  db.prepare(
    `UPDATE activities SET title = :title, status = :status, text = :text,
     isMostMeaningful = :isMostMeaningful, feedback = :feedback WHERE id = :id`,
  ).run({ id, ...activity });
}

export async function removeActivity(id: number) {
  const db = await getDb();
  db.prepare("DELETE FROM activities WHERE id = ?").run(id);
}
