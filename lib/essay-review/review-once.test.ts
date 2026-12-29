import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";
import type { Essay } from "@/lib/types";
import { findReview } from "../db/essay-reviews.ts";
import { insert } from "../db/insert.ts";
import { createTables } from "../db/schema.ts";
import { check, essayText, review } from "./answers-for-tests.ts";
import type { Ask } from "./review-essay.ts";
import { reviewOnce } from "./review-once.ts";
import { reviewer } from "./rules.ts";

const essay: Essay = {
  studentId: 1,
  draft: 1,
  status: "In progress",
  text: essayText,
  feedback: null,
};

function databaseWithEssay() {
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys = OFF");
  db.exec(createTables);
  insert(db, "essays", essay);
  return db;
}

function countingAsk() {
  const asked: string[] = [];
  const ask: Ask = async (agent) => {
    asked.push(agent.name);
    return JSON.stringify(agent === reviewer ? review : check);
  };
  return { ask, asked };
}

test("saves the review, and does not ask the AI again", async () => {
  const db = databaseWithEssay();
  const { ask, asked } = countingAsk();
  await reviewOnce(db, essay, ask);
  await reviewOnce(db, essay, ask);

  assert.equal(findReview(db, essay)?.summary, review.summary);
  assert.equal(findReview(db, essay)?.places.length, 3);
  assert.deepEqual(asked, ["essay_review", "note_check"]);
});

test("two requests at once share one review", async () => {
  const db = databaseWithEssay();
  const { ask, asked } = countingAsk();
  await Promise.all([reviewOnce(db, essay, ask), reviewOnce(db, essay, ask)]);

  assert.ok(findReview(db, essay));
  assert.deepEqual(asked, ["essay_review", "note_check"]);
});

test("does not save a review of a draft that changed meanwhile", async () => {
  const db = databaseWithEssay();
  const { ask } = countingAsk();
  const reviewing = reviewOnce(db, essay, ask);
  db.exec("UPDATE essays SET draft = 2");

  await assert.rejects(reviewing, /newer draft/);
  assert.equal(findReview(db, essay), undefined);
  assert.equal(findReview(db, { ...essay, draft: 2 }), undefined);
});

test("the review of a newer draft takes the place of the old one", async () => {
  const db = databaseWithEssay();
  const { ask } = countingAsk();
  await reviewOnce(db, essay, ask);
  db.exec("UPDATE essays SET draft = 2");
  const newer = { ...essay, draft: 2 };
  assert.equal(findReview(db, newer), undefined);

  await reviewOnce(db, newer, ask);
  assert.ok(findReview(db, newer));
  assert.equal(findReview(db, essay), undefined);
});

test("saves nothing when an agent fails, and can be tried again", async () => {
  const db = databaseWithEssay();
  const checkerIsDown: Ask = async (agent) => {
    if (agent !== reviewer) throw new Error("No answer");
    return JSON.stringify(review);
  };
  await assert.rejects(reviewOnce(db, essay, checkerIsDown), /No answer/);
  assert.equal(findReview(db, essay), undefined);

  await reviewOnce(db, essay, countingAsk().ask);
  assert.ok(findReview(db, essay));
});
