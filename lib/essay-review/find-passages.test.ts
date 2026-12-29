import assert from "node:assert/strict";
import { test } from "node:test";
import { findPassages } from "./find-passages.ts";

/** The words of the essay at every passage that was found. */
function found(text: string, ...quotes: string[]) {
  const passages = findPassages(text, quotes.map((quote) => ({ quote })));
  return passages.map(({ start, end }) => text.slice(start, end));
}

test("finds a quote and keeps what was said about it", () => {
  assert.deepEqual(findPassages("I stay calm. I help.", [{ quote: "I help.", label: "Too general" }]), [
    { start: 13, end: 20, label: "Too general" },
  ]);
});

test("leaves out a quote with other words", () => {
  assert.deepEqual(found("I like to help people.", "I love to help people.", "I like"), ["I like"]);
});

test("leaves out an empty quote", () => {
  assert.deepEqual(found("I like to help people.", "", " "), []);
});

test("takes the next place for a repeated quote, until there is none left", () => {
  const text = "I help. I learn. I help.";
  const passages = findPassages(text, Array(3).fill({ quote: "I help." }));
  assert.deepEqual(passages, [
    { start: 0, end: 7 },
    { start: 17, end: 24 },
  ]);
});

test("forgives white space, also Windows line ends", () => {
  const text = "I stay calm.\r\n\r\nI  help.";
  assert.deepEqual(found(text, "I stay calm.\n\nI help."), [text]);
  assert.deepEqual(found(text, " I stay calm. I help. "), [text]);
});

test("forgives curly quotes in the essay and in the quote", () => {
  assert.deepEqual(found("She said, “It’s good.”", `She said, "It's good."`), [
    "She said, “It’s good.”",
  ]);
  assert.deepEqual(found(`the clinic's "system"`, "the clinic’s “system”"), [
    `the clinic's "system"`,
  ]);
});

test("reads signs in a quote as plain text", () => {
  assert.deepEqual(found("Why (really)? A+ and $5.", "Why (really)?", "A+ and $5."), [
    "Why (really)?",
    "A+ and $5.",
  ]);
  assert.deepEqual(found("I help", "I.help"), []);
});

test("keeps the earlier note when two overlap, in the order of the notes", () => {
  const text = "I learned to draw blood. I learned to order supplies.";
  assert.deepEqual(found(text, "I learned to order supplies.", text, "I learned to draw blood."), [
    "I learned to order supplies.",
    "I learned to draw blood.",
  ]);
});
