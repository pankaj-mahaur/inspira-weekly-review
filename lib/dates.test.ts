import assert from "node:assert/strict";
import { mock, test } from "node:test";
import {
  addDays,
  daysFromToday,
  daysOfMonth,
  distance,
  shortDate,
  timeOfDay,
  today,
} from "./dates.ts";
import "./records-for-tests.ts";

// In the tests today is Dec 25, 2026. See records-for-tests.ts.

test("starts a new day at midnight in New York", () => {
  const noon = Date.now();
  mock.timers.setTime(Date.parse("2026-12-26T04:59Z"));
  assert.equal(today(), "2026-12-25");
  mock.timers.setTime(Date.parse("2026-12-26T05:00Z"));
  assert.equal(today(), "2026-12-26");
  mock.timers.setTime(noon);
});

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
  assert.equal(shortDate("2025-08-23"), "Aug 23, 2025");
});

test("shows the time of a session", () => {
  assert.equal(timeOfDay("2026-12-29 17:30"), "5:30 PM");
  assert.equal(timeOfDay("2026-12-29 12:00"), "12:00 PM");
  assert.equal(timeOfDay("00:15"), "12:15 AM");
  assert.equal(timeOfDay("09:05"), "9:05 AM");
});

test("lists every day of a month", () => {
  assert.equal(daysOfMonth("2027-01").length, 31);
  assert.equal(daysOfMonth("2027-04").at(-1), "2027-04-30");
  assert.equal(daysOfMonth("2027-02").at(-1), "2027-02-28");
  assert.equal(daysOfMonth("2028-02").at(-1), "2028-02-29");
});
