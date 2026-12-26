import type { DatabaseSync } from "node:sqlite";
import { daysFromToday, today } from "../dates.ts";

// The sample students are written around this Friday.
const WRITTEN_ON = "2026-12-25";

// The sample rows have the first numbers. Rows after them were added by people.
const SAMPLE_TASKS = 45;
const SAMPLE_SESSIONS = 68;

/**
 * Nobody works with the sample students every day, so after a month all of them would be late.
 * This moves their dates forward by whole weeks, which keeps the days of the week.
 * What people did or added stays where it is.
 * SQLite keeps one free number, user_version. It holds how many weeks are already moved.
 */
export function moveSampleDates(db: DatabaseSync) {
  const weeks = Math.floor(-daysFromToday(WRITTEN_ON) / 7);
  const moved = Number(db.prepare("PRAGMA user_version").get()?.user_version);
  if (weeks <= moved) return;

  const days = `'+${(weeks - moved) * 7} days'`;
  // The part after the tenth letter is the time of a session.
  const move = (column: string) =>
    `${column} = date(${column}, ${days}) || substr(${column}, 11)`;

  db.exec(`
    BEGIN;
    UPDATE students SET ${move("mcatDate")}, ${move("detailsUpdatedOn")};
    UPDATE schools SET ${move("interviewOn")};
    UPDATE tasks SET ${move("dueOn")} WHERE id <= ${SAMPLE_TASKS};
    UPDATE sessions SET ${move("startsAt")} WHERE id <= ${SAMPLE_SESSIONS}
      -- A session that took place must not land in the future.
      AND (status = 'Booked' OR date(startsAt, ${days}) < '${today()}');
    PRAGMA user_version = ${weeks};
    COMMIT;
  `);
}
