import assert from "node:assert/strict";
import { test } from "node:test";
import { lengthText } from "./application.ts";

test("says how long a text is and how much to cut", () => {
  assert.equal(lengthText("a".repeat(5300), 5300), "5,300 of 5,300 characters");
  assert.equal(lengthText("a".repeat(742), 700), "742 of 700 characters, cut 42");
});
