import { getDb } from "@/lib/db/connection";

export async function saveDoneOn(id: number, date: string | null) {
  const db = await getDb();
  db.prepare("UPDATE tasks SET doneOn = ? WHERE id = ?").run(date, id);
}
