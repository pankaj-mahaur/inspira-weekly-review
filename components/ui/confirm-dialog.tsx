"use client";

import { type RefObject, useId } from "react";
import { dangerButton, plainButton } from "@/components/ui/button-styles";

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
    <dialog
      ref={ref}
      aria-labelledby={id}
      aria-describedby={`${id}-more`}
      onClickCapture={(event) => {
        // The second click of a double click is not an answer.
        if (event.detail > 1) event.stopPropagation();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="m-auto w-96 max-w-[calc(100vw-2rem)] rounded-card bg-card text-base font-normal text-ink shadow-lg transition-opacity duration-200 backdrop:bg-ink/45 starting:opacity-0"
    >
      <div className="p-6">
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
      </div>
    </dialog>
  );
}
