import { getDb } from "@/lib/db/connection";
import { insert } from "@/lib/db/insert";

export async function saveNewNote(studentId: number, writtenOn: string, text: string) {
  const db = await getDb();
  return insert(db, "notes", { studentId, writtenOn, text });
}

export async function saveNote(id: number, text: string) {
  const db = await getDb();
  db.prepare("UPDATE notes SET text = ? WHERE id = ?").run(text, id);
}

export async function removeNote(id: number) {
  const db = await getDb();
  db.prepare("DELETE FROM notes WHERE id = ?").run(id);
}
