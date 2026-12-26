import type { Student } from "@/lib/types";
import { addDays, today } from "./dates.ts";

/** Reviews start fresh every Monday. */
export function isReviewed({ reviewedOn }: Student) {
  // getUTCDay() is 0 on a Sunday.
  const daysSinceMonday = (new Date(today()).getUTCDay() + 6) % 7;
  return reviewedOn !== null && reviewedOn >= addDays(today(), -daysSinceMonday);
}

/** The students come in order of urgency, so the first one left is the next one. */
export function nextToReview(students: Student[]) {
  return students.find((student) => !isReviewed(student));
}
