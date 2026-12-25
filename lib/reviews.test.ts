import assert from "node:assert/strict";
import { test } from "node:test";
import { student } from "./records-for-tests.ts";
import { isReviewed, nextToReview } from "./reviews.ts";

// Today is always Friday, Dec 25, 2026, so this week starts on Dec 21.

test("a review counts until the next Monday", () => {
  assert.equal(isReviewed(student({ reviewedOn: "2026-12-21" })), true);
  assert.equal(isReviewed(student({ reviewedOn: "2026-12-20" })), false);
  assert.equal(isReviewed(student({ reviewedOn: null })), false);
});

test("the next student is the first one not reviewed yet", () => {
  const reviewed = student({ id: 1, reviewedOn: "2026-12-25" });

  assert.equal(nextToReview([reviewed, student({ id: 2 }), student({ id: 3 })])?.id, 2);
  assert.equal(nextToReview([reviewed]), undefined);
});
