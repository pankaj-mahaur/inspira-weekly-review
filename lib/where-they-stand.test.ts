import assert from "node:assert/strict";
import { test } from "node:test";
import { activity, school, student } from "./records-for-tests.ts";
import { whereTheyStand } from "./where-they-stand.ts";

// In the tests today is Dec 25, 2026. See records-for-tests.ts.

test("MCAT prep shows the test date", () => {
  const stage = "MCAT prep";
  assert.equal(
    whereTheyStand(student({ stage, mcatDate: "2027-01-15" })),
    "MCAT Jan 15, in 21 days",
  );
  assert.equal(whereTheyStand(student({ stage })), "No MCAT date recorded");
});

test("Writing shows how far the application is", () => {
  const activities = [activity({}), activity({ status: "Ready" })];
  const statement = {
    studentId: 1,
    draft: 2,
    status: "In progress" as const,
    text: null,
    feedback: null,
  };
  assert.equal(
    whereTheyStand(student({ statement, activities })),
    "Personal statement in progress, 1 of 2 activities ready",
  );
  assert.equal(
    whereTheyStand(student()),
    "Personal statement not recorded, no activities recorded",
  );
});

test("Interviews counts the ones still ahead", () => {
  const past = school({ interviewOn: "2026-12-10" });
  const ahead = school({ interviewOn: "2027-01-06" });
  const progress = (...schools: ReturnType<typeof school>[]) =>
    whereTheyStand(student({ stage: "Interviews", schools }));

  assert.equal(progress(past, ahead), "2 schools, 2 interviews (1 ahead)");
  assert.equal(progress(past), "1 school, 1 interview (all done)");
  assert.equal(progress(school({})), "1 school, no interviews recorded");
});

test("Decisions shows the answers so far", () => {
  const decisions = (...schools: ReturnType<typeof school>[]) =>
    whereTheyStand(student({ stage: "Decisions", schools }));

  assert.equal(
    decisions(school({ status: "Accepted" }), school({ status: "Waitlisted" })),
    "1 accepted, 1 waitlisted",
  );
  assert.equal(decisions(school({})), "Waiting on schools");
});
