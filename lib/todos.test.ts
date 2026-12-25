import assert from "node:assert/strict";
import { test } from "node:test";
import { student, task } from "./records-for-tests.ts";
import { findTodos, isLate } from "./todos.ts";

// Today is always Dec 25, 2026.

test("lists only the open tasks of the counselor, first due date first", () => {
  const mine = (id: number, dueOn: string | null) => task({ id, dueOn, waitingOn: "Me" });
  const todos = findTodos([
    student({ tasks: [mine(1, null), mine(2, "2027-01-05"), task({ id: 3 })] }),
    student({ tasks: [mine(4, "2026-12-23"), { ...mine(5, null), doneOn: "2026-12-20" }] }),
  ]);

  assert.deepEqual(
    todos.map(({ id }) => id),
    [4, 2, 1],
  );
  assert.deepEqual(todos.map(isLate), [true, false, false]);
});
