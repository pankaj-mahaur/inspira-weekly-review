"use client";

import { useState } from "react";
import { TaskFields } from "@/components/student/task-fields";

export function FollowUps() {
  const [count, setCount] = useState(1);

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
      {Array.from({ length: count }, (_, index) => (
        <TaskFields key={index} label={`Follow-up ${index + 1}`} autoFocus={index > 0} />
      ))}
      <button
        type="button"
        onClick={() => setCount(count + 1)}
        className="min-h-11 cursor-pointer text-sm font-semibold text-brand underline-offset-4 hover:underline"
      >
        Add another follow-up
      </button>
    </fieldset>
  );
}
