"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { checkStudents } from "@/lib/checks";
import { TODAY } from "@/lib/dates";
import { listStudents, saveReviewedOn } from "@/lib/db/students";
import { nextToReview } from "@/lib/reviews";

export async function setReviewed(studentId: number, isReviewed: boolean) {
  await saveReviewedOn(studentId, isReviewed ? TODAY : null);
  refresh();
}

export async function reviewAndOpenNext(studentId: number) {
  await saveReviewedOn(studentId, TODAY);
  refresh();

  const next = nextToReview(checkStudents(await listStudents()));
  redirect(next ? `/students/${next.id}` : "/");
}
