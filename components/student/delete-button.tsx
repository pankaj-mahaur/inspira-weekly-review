"use client";

import { useTransition } from "react";
import { focusItem } from "@/components/student/focus-item";

type DeleteButtonProps = {
  question: string;
  /** Deletes the row and returns the id of its panel on the page. */
  action: () => Promise<string>;
};

/** Asks first, because a deleted row cannot be brought back. */
export function DeleteButton({ question, action }: DeleteButtonProps) {
  const [isDeleting, startDeleting] = useTransition();

  return (
    <button
      type="button"
      disabled={isDeleting}
      onClick={() => {
        if (confirm(question)) startDeleting(async () => focusItem(await action()));
      }}
      className="min-h-11 cursor-pointer px-2 font-semibold text-attention-ink underline-offset-4 hover:underline"
    >
      {isDeleting ? "Deleting..." : "Delete"}
    </button>
  );
}
