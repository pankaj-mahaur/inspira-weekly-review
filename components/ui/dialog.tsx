"use client";

import { type ComponentProps, type RefObject, useEffect } from "react";

type DialogProps = ComponentProps<"dialog"> & {
  /** Opens the window with ref.current.showModal(). */
  ref: RefObject<HTMLDialogElement | null>;
};

/** A window in the middle of the screen. Escape and a click outside close it. */
export function Dialog({ ref, className = "", children, ...props }: DialogProps) {
  // Next.js keeps a page that was left. A window open there would block the next page.
  useEffect(() => {
    const dialog = ref.current;
    return () => dialog?.close();
  }, [ref]);

  return (
    <dialog
      {...props}
      ref={ref}
      // Not onClick, because selecting text can end outside the window.
      onMouseDown={(event) => {
        // The second click of a double click on the button is not a click outside.
        if (event.target !== event.currentTarget || event.detail > 1) return;
        // Lets the focus go back to the button.
        event.preventDefault();
        ref.current?.close();
      }}
      className={`m-auto max-w-[calc(100vw-2rem)] overflow-hidden rounded-card bg-card text-base font-normal text-ink shadow-lg transition-opacity duration-200 backdrop:bg-ink/45 starting:opacity-0 ${className}`}
    >
      {/* This part scrolls, because a press on a scrollbar of the dialog counts as outside. */}
      <div className="max-h-[calc(100dvh-2.5rem)] overflow-y-auto p-6">{children}</div>
    </dialog>
  );
}
