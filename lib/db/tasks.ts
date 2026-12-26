import { getDb } from "@/lib/db/connection";
import { insert } from "@/lib/db/insert";
import type { NewTask } from "@/lib/forms";

export async function addTasks(studentId: number, tasks: NewTask[]) {
  const db = await getDb();
  return tasks.map((task) => insert(db, "tasks", { studentId, kind: "Task", ...task }));
}

export async function saveTask(id: number, { title, dueOn, waitingOn }: NewTask) {
  const db = await getDb();
  db.prepare("UPDATE tasks SET title = ?, dueOn = ?, waitingOn = ? WHERE id = ?").run(
    title,
    dueOn,
    waitingOn,
    id,
  );
}

export async function removeTask(id: number) {
  const db = await getDb();
  db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
}

export async function saveDoneOn(id: number, date: string | null) {
  const db = await getDb();
  db.prepare("UPDATE tasks SET doneOn = ? WHERE id = ?").run(date, id);
}
