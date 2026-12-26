"use client";

import { useRef, useTransition } from "react";
import { focusItem } from "@/components/student/focus-item";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

type DeleteButtonProps = {
  question: string;
  /** Deletes the row and returns the id of its panel on the page. */
  action: () => Promise<string>;
};

/** Asks first, because a deleted row cannot be brought back. */
export function DeleteButton({ question, action }: DeleteButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isDeleting, startDeleting] = useTransition();

  return (
    <>
      <button
        type="button"
        disabled={isDeleting}
        onClick={() => dialogRef.current?.showModal()}
        className="ml-auto min-h-11 cursor-pointer px-2 font-semibold text-attention-ink underline-offset-4 hover:underline"
      >
        {isDeleting ? "Deleting..." : "Delete"}
      </button>
      <ConfirmDialog
        ref={dialogRef}
        question={question}
        explanation="This cannot be undone."
        yes="Delete"
        no="Keep it"
        onYes={() => startDeleting(async () => focusItem(await action()))}
      />
    </>
  );
}
