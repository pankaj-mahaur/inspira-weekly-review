import assert from "node:assert/strict";
import { test } from "node:test";
import { check, review } from "./answers-for-tests.ts";
import { readCheck, readReview } from "./read-answer.ts";

test("reads the answers of both agents", () => {
  assert.deepEqual(readReview(JSON.stringify(review)), review);
  assert.deepEqual(readCheck(JSON.stringify(check)), check);
});

test("takes empty lists", () => {
  const nothing = { ...review, missing: [], places: [], strong: [] };
  assert.deepEqual(readReview(JSON.stringify(nothing)), nothing);
});

test("refuses broken JSON, without repeating the essay in the error", () => {
  const cutOff = JSON.stringify(review).slice(0, -20);
  assert.throws(() => readReview(cutOff), { message: "The answer is not JSON" });
  assert.throws(() => readReview("I learned to draw blood."), { message: "The answer is not JSON" });
});

test("refuses JSON with another shape", () => {
  const wrongShapes = [
    null,
    [],
    {},
    { ...review, summary: null },
    { ...review, fixFirst: "Nothing" },
    { ...review, places: undefined },
    { ...review, places: {} },
    { ...review, places: [null] },
    { ...review, places: [{ quote: "I help.", rule: "Too general", reason: "Plain." }] },
  ];
  for (const wrong of wrongShapes) {
    assert.throws(() => readReview(JSON.stringify(wrong)), /shape/);
  }
  assert.throws(() => readCheck('{"notes":[{"number":"1","reason":"","keep":true}]}'), /shape/);
  assert.throws(() => readCheck('{"notes":[{"number":1,"reason":"","keep":"no"}]}'), /shape/);
});
