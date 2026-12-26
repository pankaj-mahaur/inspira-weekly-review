import assert from "node:assert/strict";
import { test } from "node:test";
import type { StudentRecord } from "@/lib/types";
import { findDetailsToCheck } from "./details-to-check.ts";
import { school, session, student } from "./records-for-tests.ts";

// In the tests today is Dec 25, 2026. See records-for-tests.ts.

const detailsFor = (changes: Partial<StudentRecord>) =>
  findDetailsToCheck(student({ appliedBefore: "No", ...changes }));

test("a complete record has nothing to check", () => {
  const complete = { gpaStudent: 3.8, gpaOfficial: 3.8, mcatStudent: 511, mcatOfficial: 511 };
  assert.deepEqual(detailsFor(complete), []);
});

test("shows both values when they disagree", () => {
  assert.deepEqual(detailsFor({ gpaStudent: 3.91, gpaOfficial: 3.9 }), [
    { text: "Student said GPA 3.91. Official is 3.90. Check with student." },
  ]);
  assert.deepEqual(detailsFor({ mcatStudent: 514, mcatOfficial: 511 }), [
    { text: "Student said MCAT 514. Official report 511. Check with student." },
  ]);
});

test("asks for a score only after the scores are out", () => {
  assert.equal(detailsFor({ mcatDate: "2026-11-01" }).length, 1);
  assert.equal(detailsFor({ mcatDate: "2026-12-11" }).length, 0);
});

test("points to the session or school it is about", () => {
  const sessions = [session({ status: "Booked", startsAt: "2026-12-22 19:00" })];
  const schools = [school({ interviewOn: "2027-01-06" })];

  assert.equal(detailsFor({ sessions })[0].anchor, "session-5");
  assert.equal(detailsFor({ stage: "Applied", schools })[0].anchor, "school-3");
});
