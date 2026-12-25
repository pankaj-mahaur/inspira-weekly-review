"use client";

import { startTransition, useOptimistic } from "react";
import { setTaskDone } from "@/actions/tasks";

type TaskCheckboxProps = { id: number; title: string; isDone: boolean };

export function TaskCheckbox({ id, title, isDone }: TaskCheckboxProps) {
  // Shows the tick at once, while the server is still saving it.
  const [isChecked, setIsChecked] = useOptimistic(isDone);

  function save(checked: boolean) {
    startTransition(async () => {
      setIsChecked(checked);
      await setTaskDone(id, checked);
    });
  }

  return (
    <label className="grid size-11 shrink-0 cursor-pointer place-items-center">
      <span className="sr-only">Done: {title}</span>
      <input
        type="checkbox"
        checked={isChecked}
        onChange={(event) => save(event.target.checked)}
        className="size-6 cursor-pointer accent-brand"
      />
    </label>
  );
}
