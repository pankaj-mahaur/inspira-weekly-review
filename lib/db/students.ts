import type { Student } from "@/lib/types";
import { getDb } from "@/lib/db/connection";

export async function listStudents() {
  const db = await getDb();
  return db.prepare("SELECT * FROM students ORDER BY name").all() as Student[];
}
