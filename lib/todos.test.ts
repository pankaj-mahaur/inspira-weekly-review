import assert from "node:assert/strict";
import { test } from "node:test";
import { checkStudents } from "./checks.ts";
import { student, task } from "./records-for-tests.ts";
import { findTodos, isLate } from "./todos.ts";

// In the tests today is Dec 25, 2026. See records-for-tests.ts.

test("lists what the counselor owes or did today, first due date first", () => {
  const mine = (id: number, dueOn: string | null) => task({ id, dueOn, waitingOn: "Me" });
  const doneYesterday = { ...mine(5, "2026-12-22"), doneOn: "2026-12-24" };
  const doneToday = { ...mine(6, "2026-12-29"), doneOn: "2026-12-25" };
  const students = checkStudents([
    student({ tasks: [mine(1, null), mine(2, "2027-01-05"), task({ id: 3 })] }),
    student({ tasks: [mine(4, "2026-12-23"), doneYesterday, doneToday] }),
  ]);
  const todos = findTodos(students);

  assert.deepEqual(
    todos.map(({ id }) => id),
    [4, 6, 2, 1],
  );
  assert.deepEqual(todos.map(isLate), [true, false, false, false]);
});
