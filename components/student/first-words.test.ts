import assert from "node:assert/strict";
import { test } from "node:test";
import { firstWords } from "./first-words.ts";

test("shortens a long passage and keeps a short one", () => {
  assert.equal(firstWords("I have always wanted to help people."), "I have always wanted to help ...");
  assert.equal(firstWords(" I want\r\nto help. "), "I want to help.");
});

test("leaves out quotation marks", () => {
  assert.equal(
    firstWords('"Can asthma make you sad?" she wrote. "My inhaler works."'),
    "Can asthma make you sad? she ...",
  );
  assert.equal(firstWords("“Come back tomorrow.”"), "Come back tomorrow.");
});
