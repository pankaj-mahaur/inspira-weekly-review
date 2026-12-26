import type { ComponentProps, RefObject } from "react";

type DialogProps = ComponentProps<"dialog"> & {
  /** Opens the window with ref.current.showModal(). */
  ref: RefObject<HTMLDialogElement | null>;
};

/** A window in the middle of the screen. Escape and a click outside close it. */
export function Dialog({ ref, className = "", children, ...props }: DialogProps) {
  return (
    <dialog
      {...props}
      ref={ref}
      onClick={(event) => {
        if (event.target === event.currentTarget) ref.current?.close();
      }}
      className={`m-auto max-w-[calc(100vw-2rem)] rounded-card bg-card text-base font-normal text-ink shadow-lg transition-opacity duration-200 backdrop:bg-ink/45 starting:opacity-0 ${className}`}
    >
      <div className="p-6">{children}</div>
    </dialog>
  );
}
