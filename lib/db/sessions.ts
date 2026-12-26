import { getDb } from "@/lib/db/connection";
import { insert } from "@/lib/db/insert";
import type { NewSession } from "@/lib/forms";
import type { Session } from "@/lib/types";

export async function addSession(studentId: number, session: NewSession) {
  return insert(await getDb(), "sessions", { studentId, ...session });
}

export async function saveSession(
  id: number,
  { startsAt, type, status, notes }: NewSession,
) {
  const db = await getDb();
  db.prepare(
    "UPDATE sessions SET startsAt = ?, type = ?, status = ?, notes = ? WHERE id = ?",
  ).run(startsAt, type, status, notes, id);
}

export async function removeSession(id: number) {
  const db = await getDb();
  db.prepare("DELETE FROM sessions WHERE id = ?").run(id);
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
