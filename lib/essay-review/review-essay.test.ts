import assert from "node:assert/strict";
import { test } from "node:test";
import { check, essayText, review } from "./answers-for-tests.ts";
import type { Check, Review } from "./read-answer.ts";
import { type Ask, reviewEssay } from "./review-essay.ts";
import { reviewer } from "./rules.ts";

/** Answers like the two agents, and remembers what they were asked. */
function agents(reviewAnswer: Review, checkAnswer: Check) {
  const asked: string[] = [];
  const ask: Ask = async (agent, text) => {
    asked.push(text);
    return JSON.stringify(agent === reviewer ? reviewAnswer : checkAnswer);
  };
  return { ask, asked };
}

const keepAll: Check = {
  notes: check.notes.map((note) => ({ ...note, keep: true })),
};

test("keeps what the checker keeps, the most important place first", async () => {
  const { summary, fixFirst, missing, places } = await reviewEssay(
    essayText,
    agents(review, check).ask,
  );

  assert.equal(summary, review.summary);
  assert.equal(fixFirst, null);
  assert.deepEqual(missing, []);
  assert.deepEqual(
    places.map(({ start, end, label }) => [label, essayText.slice(start, end)]),
    [
      ["Reads like a list", review.places[0].quote],
      ["Too general", review.places[2].quote],
      ["Strong moment", review.strong[0].quote],
    ],
  );
  assert.equal(places[0].question, review.places[0].question);
  assert.equal(places[2].question, null);
});

test("shows the checker the essay and the numbered notes", async () => {
  const { ask, asked } = agents(review, check);
  await reviewEssay(essayText, ask);

  const [toReviewer, toChecker] = asked;
  assert.equal(toReviewer, essayText);
  assert.equal(
    toChecker,
    `ESSAY
${essayText}

NOTES
1. Summary | ${review.summary}
2. Fix first | ${review.fixFirst.text}
3. Missing | Why a doctor
4. Reads like a list | "${review.places[0].quote}" | ${review.places[0].reason}
5. No lesson learned | "${review.places[1].quote}" | ${review.places[1].reason}
6. Too general | "${review.places[2].quote}" | ${review.places[2].reason}
7. Strong moment | "${review.strong[0].quote}" | ${review.strong[0].reason}`,
  );
});

test("leaves out a dropped summary, and notes the checker does not mention", async () => {
  const checked = {
    notes: [
      { number: 1, reason: "Not in the essay.", keep: false },
      { number: 4, reason: "Right.", keep: true },
    ],
  };
  const { summary, fixFirst, missing, places } = await reviewEssay(
    essayText,
    agents(review, checked).ask,
  );
  assert.equal(summary, null);
  assert.equal(fixFirst, null);
  assert.deepEqual(missing, []);
  assert.deepEqual(
    places.map(({ label }) => label),
    ["Reads like a list"],
  );
});

test("fails when the checker skipped notes and nothing to improve is left", async () => {
  const [first] = keepAll.notes;
  for (const notes of [[], [first]]) {
    await assert.rejects(reviewEssay(essayText, agents(review, { notes }).ask), /skipped/);
  }
});

test("has nothing to improve when the checker dropped every note", async () => {
  const notes = keepAll.notes.map((note) => ({ ...note, keep: note.number === 1 }));
  assert.deepEqual(await reviewEssay(essayText, agents(review, { notes }).ask), {
    summary: review.summary,
    fixFirst: null,
    missing: [],
    places: [],
  });
});

test("leaves out a place that is not in the essay, and numbers the rest", async () => {
  const [first, ...others] = review.places;
  const places = [{ ...first, quote: "I learned to drive." }, ...others];
  const { ask, asked } = agents({ ...review, places }, keepAll);
  const result = await reviewEssay(essayText, ask);

  assert.match(asked[1], /^4\. No lesson learned/m);
  assert.deepEqual(
    result.places.map(({ label }) => label),
    ["No lesson learned", "Too general", "Strong moment"],
  );
});

test("leaves out names we do not have", async () => {
  const [first, ...others] = review.places;
  const answer = {
    ...review,
    missing: [{ text: "A better title", question: "What is it about?" }],
    places: [{ ...first, rule: "Boring" }, ...others],
  };
  const result = await reviewEssay(essayText, agents(answer, keepAll).ask);
  assert.deepEqual(result.missing, []);
  assert.equal(result.places[0].label, "No lesson learned");
});

test("has nothing to fix first when the reviewer says so", async () => {
  for (const text of ["Nothing", "Nothing.", "", " "]) {
    const answer = { ...review, fixFirst: { text, question: "" } };
    const { ask, asked } = agents(answer, keepAll);
    assert.equal((await reviewEssay(essayText, ask)).fixFirst, null);
    assert.match(asked[1], /^2\. Missing/m);
  }
});

test("takes a review without places", async () => {
  const answer = { ...review, places: [], strong: [] };
  const { summary, places } = await reviewEssay(essayText, agents(answer, keepAll).ask);
  assert.equal(summary, review.summary);
  assert.deepEqual(places, []);
});

test("fails when no place to improve is in the essay, without asking the checker", async () => {
  const places = review.places.map((place) => ({ ...place, quote: "I learned to drive." }));
  const { ask, asked } = agents({ ...review, places }, keepAll);
  await assert.rejects(reviewEssay(essayText, ask), /quote/);
  assert.equal(asked.length, 1);
});
