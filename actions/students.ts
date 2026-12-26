"use server";

import { redirect } from "next/navigation";
import { checkStudents } from "@/lib/checks";
import { TODAY } from "@/lib/dates";
import { listStudents, saveLastReminderOn, saveReviewedOn } from "@/lib/db/students";
import { nextToReview } from "@/lib/reviews";
import { showChanges } from "@/lib/show-changes";

export async function setReviewed(studentId: number, isReviewed: boolean) {
  await saveReviewedOn(studentId, isReviewed ? TODAY : null);
  showChanges();
}

export async function reviewAndOpenNext(studentId: number) {
  await saveReviewedOn(studentId, TODAY);
  showChanges();

  const next = nextToReview(checkStudents(await listStudents()));
  redirect(next ? `/students/${next.id}` : "/?view=summary");
}

export async function recordReminder(studentId: number) {
  await saveLastReminderOn(studentId, TODAY);
  showChanges();
}
