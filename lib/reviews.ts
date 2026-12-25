import type { Student } from "@/lib/types";
import { addDays, TODAY } from "./dates.ts";

// Reviews start fresh every Monday. getUTCDay() is 0 on a Sunday.
const daysSinceMonday = (new Date(TODAY).getUTCDay() + 6) % 7;
const MONDAY = addDays(TODAY, -daysSinceMonday);

export function isReviewed({ reviewedOn }: Student) {
  return reviewedOn !== null && reviewedOn >= MONDAY;
}

/** The students come in order of urgency, so the first one left is the next one. */
export function nextToReview(students: Student[]) {
  return students.find((student) => !isReviewed(student));
}
