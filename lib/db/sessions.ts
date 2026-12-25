import { getDb } from "@/lib/db/connection";
import { insert } from "@/lib/db/insert";
import type { NewSession } from "@/lib/forms";
import type { Session } from "@/lib/types";

export async function addSession(studentId: number, session: NewSession) {
  return insert(await getDb(), "sessions", { studentId, ...session });
}

export async function saveResult(
  id: number,
  { status, notes }: Pick<Session, "status" | "notes">,
) {
  const db = await getDb();
  db.prepare("UPDATE sessions SET status = ?, notes = ? WHERE id = ?").run(
    status,
    notes,
    id,
  );
}
