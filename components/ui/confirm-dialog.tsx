"use client";

import { type RefObject, useId } from "react";
import { dangerButton, plainButton } from "@/components/ui/button-styles";
import { Dialog } from "@/components/ui/dialog";

type ConfirmDialogProps = {
  /** Opens the question with ref.current.showModal(). */
  ref: RefObject<HTMLDialogElement | null>;
  question: string;
  explanation: string;
  yes: string;
  no: string;
  onYes: () => void;
};

/** A question in the middle of the screen. Escape and a click outside mean no. */
export function ConfirmDialog({
  ref,
  question,
  explanation,
  yes,
  no,
  onYes,
}: ConfirmDialogProps) {
  const id = useId();
  const close = () => ref.current?.close();

  return (
    <Dialog
      ref={ref}
      aria-labelledby={id}
      aria-describedby={`${id}-more`}
      onClickCapture={(event) => {
        // The second click of a double click is not an answer.
        if (event.detail > 1) event.stopPropagation();
      }}
      className="w-96"
    >
      <h2 id={id} className="text-lg font-semibold text-pretty wrap-anywhere">
        {question}
      </h2>
      <p id={`${id}-more`} className="mt-1 text-quiet">
        {explanation}
      </p>
      <div className="mt-5 flex flex-wrap justify-end gap-3">
        <button type="button" onClick={close} className={plainButton}>
          {no}
        </button>
        <button
          type="button"
          onClick={() => {
            close();
            onYes();
          }}
          className={dangerButton}
        >
          {yes}
        </button>
      </div>
    </Dialog>
  );
}
