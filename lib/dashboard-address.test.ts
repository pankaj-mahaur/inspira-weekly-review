import assert from "node:assert/strict";
import { test } from "node:test";
import type { CheckedStudent } from "@/lib/checks";
import { dashboardAddress, isShown } from "./dashboard-address.ts";

const maya: Pick<CheckedStudent, "name" | "group" | "stage"> = {
  name: "Maya Raman",
  group: "Needs attention",
  stage: "Writing",
};
const shows = (address: string) => isShown(maya, new URLSearchParams(address));

test("shows everyone without a filter", () => {
  assert.equal(shows(""), true);
  assert.equal(shows("view=todos"), true);
});

test("shows only the group or the stage in the address", () => {
  assert.equal(shows("group=Needs+attention"), true);
  assert.equal(shows("group=Check+soon"), false);
  assert.equal(shows("stage=Writing"), true);
  assert.equal(shows("stage=Paused"), false);
});

test("finds a part of the name, with any capitals and spaces", () => {
  assert.equal(shows("q=raman"), true);
  assert.equal(shows("q=+MAYA+"), true);
  assert.equal(shows("q=sofia"), false);
});

test("writes a short address when nothing is chosen", () => {
  assert.equal(dashboardAddress(new URLSearchParams()), "/");
  assert.equal(dashboardAddress(new URLSearchParams({ q: "ma" })), "/?q=ma");
});
