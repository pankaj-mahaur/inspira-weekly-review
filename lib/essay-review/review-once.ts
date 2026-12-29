import type { DatabaseSync } from "node:sqlite";
import type { Essay } from "@/lib/types";
import { findReview, saveReview } from "../db/essay-reviews.ts";
import { type Ask, reviewEssay } from "./review-essay.ts";

const running = new Map<string, Promise<void>>();

/** The AI reads a draft once. A second request waits for the review that is already running. */
export async function reviewOnce(db: DatabaseSync, essay: Essay, ask: Ask) {
  if (findReview(db, essay)) return;

  const draft = `${essay.studentId}/${essay.draft}`;
  let review = running.get(draft);
  if (!review) {
    review = reviewAndSave(db, essay, ask).finally(() => running.delete(draft));
    running.set(draft, review);
  }
  await review;
}

async function reviewAndSave(db: DatabaseSync, essay: Essay, ask: Ask) {
  const review = await reviewEssay(essay.text, ask);
  if (!saveReview(db, essay, review)) throw new Error("There is a newer draft by now");
}
