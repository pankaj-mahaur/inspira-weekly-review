"use client";

import { useRef, useState } from "react";
import { TaskFields } from "@/components/student/task-fields";

export function FollowUps() {
  // One number per follow-up, so the others keep their text when one is taken out.
  const [numbers, setNumbers] = useState([0]);
  const addButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <fieldset
      onKeyDown={(event) => {
        // Enter in a follow-up would save the whole session too early.
        if (event.key === "Enter" && event.target instanceof HTMLInputElement) {
          event.preventDefault();
        }
      }}
      className="space-y-3"
    >
      <legend className="text-sm font-semibold">
        Follow-ups <span className="font-normal text-quiet">Each one becomes a task.</span>
      </legend>
      {numbers.map((number, index) => (
        <TaskFields key={number} label={`Follow-up ${index + 1}`} autoFocus={number > 0}>
          {numbers.length > 1 && (
            <button
              type="button"
              onClick={() => {
                setNumbers(numbers.filter((other) => other !== number));
                addButtonRef.current?.focus();
              }}
              className="min-h-11 cursor-pointer self-end justify-self-start text-sm font-semibold text-attention-ink underline-offset-4 hover:underline"
            >
              Remove<span className="sr-only"> follow-up {index + 1}</span>
            </button>
          )}
        </TaskFields>
      ))}
      <button
        ref={addButtonRef}
        type="button"
        onClick={() => setNumbers([...numbers, Math.max(...numbers) + 1])}
        className="min-h-11 cursor-pointer text-sm font-semibold text-brand underline-offset-4 hover:underline"
      >
        Add another follow-up
      </button>
    </fieldset>
  );
}
