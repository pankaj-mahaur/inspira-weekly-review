import assert from "node:assert/strict";
import { test } from "node:test";
import { addDays, daysFromToday, distance, shortDate } from "./dates.ts";

// Today is always Dec 25, 2026.

test("counts days from today, before and after", () => {
  assert.equal(daysFromToday("2026-12-25"), 0);
  assert.equal(daysFromToday("2026-12-16"), -9);
  assert.equal(daysFromToday("2027-01-06"), 12);
});

test("ignores the time of a session", () => {
  assert.equal(daysFromToday("2026-12-24 23:30"), -1);
});

test("says how far away a date is", () => {
  assert.equal(distance("2026-12-25"), "today");
  assert.equal(distance("2026-12-26"), "in 1 day");
  assert.equal(distance("2026-12-22"), "3 days ago");
});

test("adds and removes days across a new year", () => {
  assert.equal(addDays("2026-12-30", 5), "2027-01-04");
  assert.equal(addDays("2027-01-05", -10), "2026-12-26");
});

test("shows a short date", () => {
  assert.equal(shortDate("2026-12-16"), "Dec 16");
  assert.equal(shortDate("2026-12-17 16:00"), "Dec 17");
});
