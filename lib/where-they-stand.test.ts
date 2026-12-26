import assert from "node:assert/strict";
import { test } from "node:test";
import { school, student, task } from "./records-for-tests.ts";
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

test("Writing shows what the student is working on", () => {
  const tasks = [
    task({ title: "Review school list", waitingOn: "Me" }),
    task({ title: "Activities list", note: "9 of 15 entries. Needs dates." }),
  ];
  assert.equal(
    whereTheyStand(student({ tasks })),
    "Activities list · 9 of 15 entries",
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
