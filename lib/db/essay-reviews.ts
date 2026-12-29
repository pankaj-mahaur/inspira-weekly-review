import type { DatabaseSync } from "node:sqlite";
import type { Essay, EssayReview } from "@/lib/types";

type Draft = Pick<Essay, "studentId" | "draft">;

/** Only finds the review of this draft, never one of an older text. */
export function findReview(db: DatabaseSync, { studentId, draft }: Draft) {
  const row = db
    .prepare("SELECT result FROM essayReviews WHERE studentId = ? AND draft = ?")
    .get(studentId, draft);
  return row && (JSON.parse(String(row.result)) as EssayReview);
}

/** Takes the place of the review before it. Saves nothing when the student has a newer draft. */
export function saveReview(
  db: DatabaseSync,
  { studentId, draft }: Draft,
  review: EssayReview,
) {
  const { changes } = db
    .prepare(
      `INSERT INTO essayReviews (studentId, draft, result)
       SELECT studentId, draft, ? FROM essays WHERE studentId = ? AND draft = ?
       ON CONFLICT (studentId) DO UPDATE
       SET draft = excluded.draft, result = excluded.result`,
    )
    .run(JSON.stringify(review), studentId, draft);
  return changes > 0;
}
