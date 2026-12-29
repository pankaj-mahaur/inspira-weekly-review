"use client";

import { useState } from "react";
import { textLink } from "@/components/ui/text-link";

/** Puts a line in the feedback form of the same panel. The counselor still has to save it. */
export function AddToFeedback({ line }: { line: string }) {
  const [result, setResult] = useState<"added" | "full" | null>(null);

  function add(panel: HTMLElement | null) {
    const findField = () =>
      panel?.querySelector<HTMLTextAreaElement>("textarea[name=feedback]");

    function write() {
      const field = findField();
      if (!field) return;
      if (!field.value.includes(line)) {
        const text = [field.value.trimEnd(), line].filter(Boolean).join("\n");
        // The browser only checks the limit of the field while someone types.
        if (text.length > field.maxLength) return setResult("full");
        field.value = text;
        field.scrollTop = field.scrollHeight;
      }
      setResult("added");
      // The line is saved or gone when the form closes.
      field.closest("details")?.addEventListener("toggle", () => setResult(null), { once: true });
    }

    const form = findField()?.closest("details");
    if (!form) return;
    if (form.open) return write();
    // The form fills its fields again when it opens, so the line has to come after that.
    form.addEventListener("toggle", write, { once: true });
    form.open = true;
  }

  return (
    <>
      <button
        type="button"
        onClick={(event) => add(event.currentTarget.closest("section"))}
        className={`${textLink} min-h-11 cursor-pointer text-sm`}
      >
        {result === "added" ? "Added, not saved yet" : "Add to feedback"}
      </button>
      <span role="status" className="text-sm text-attention-ink">
        {result === "full" && "The feedback is full. Nothing was added."}
      </span>
    </>
  );
}
