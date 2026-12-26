import { io } from "next/cache";
import { DatabaseSync } from "node:sqlite";
import { moveSampleDates } from "@/lib/db/move-sample-dates";
import { createTables } from "@/lib/db/schema";
import { addSampleStudents } from "@/lib/db/seed";

let db: DatabaseSync | undefined;

function openDatabase() {
  const database = new DatabaseSync("weekly-review.db");
  database.exec(createTables);

  const isEmpty = !database.prepare("SELECT 1 FROM students LIMIT 1").get();
  if (isEmpty) addSampleStudents(database);

  return database;
}

export async function getDb() {
  // Without this, Next.js would read the database once at build time and keep that result.
  await io();
  db ??= openDatabase();
  moveSampleDates(db);
  return db;
}
