"use client";

import { useOptimistic } from "react";
import { setReviewed } from "@/actions/students";

type ReviewButtonProps = { studentId: number; name: string; isReviewed: boolean };

export function ReviewButton({ studentId, name, isReviewed }: ReviewButtonProps) {
  // Shows the change at once, while the server is still saving it.
  const [isDone, setIsDone] = useOptimistic(isReviewed);

  async function save() {
    setIsDone(!isDone);
    await setReviewed(studentId, !isDone);
  }

  return (
    <form action={save} className="flex items-baseline justify-end gap-2 text-quiet">
      {isDone && "Reviewed"}
      <button
        data-tour={isDone ? undefined : "review"}
        onClick={(event) => {
          // The second click of a double click would undo it.
          if (event.detail > 1) event.preventDefault();
        }}
        className={`-my-3 min-h-11 cursor-pointer font-semibold whitespace-nowrap text-brand underline-offset-4 hover:underline ${isDone ? "" : "lg:-my-2 lg:min-h-9 lg:rounded-full lg:border lg:border-line lg:px-3.5 lg:hover:border-field lg:hover:no-underline"}`}
      >
        {isDone ? "Undo" : "Mark reviewed"}
        <span className="sr-only">: {name}</span>
      </button>
    </form>
  );
}
