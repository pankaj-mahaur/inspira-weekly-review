"use server";

import { refresh } from "next/cache";
import { TODAY } from "@/lib/dates";
import { saveReviewedOn } from "@/lib/db/students";

export async function setReviewed(studentId: number, isReviewed: boolean) {
  await saveReviewedOn(studentId, isReviewed ? TODAY : null);
  refresh();
}
