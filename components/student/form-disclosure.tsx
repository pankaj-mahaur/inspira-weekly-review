"use client";

import {
  Fragment,
  type ReactNode,
  startTransition,
  useEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { focusItem, scrollToItem } from "@/components/student/focus-item";
import { plainButton } from "@/components/ui/button-styles";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { SaveButton } from "@/components/ui/save-button";

type FormDisclosureProps = {
  label: ReactNode;
  /** Saves the form and returns the id of the saved row on the page. */
  action: (form: FormData) => Promise<string>;
  /** Only for a form that edits a row. The label then sits in the corner of that row. */
  deleteButton?: ReactNode;
  children: ReactNode;
};

const cornerLink =
  "absolute top-0 right-0 flex min-h-12 cursor-pointer items-center px-2 text-sm font-semibold text-brand underline-offset-4 hover:underline";

/** A button that opens a form below it. Saving closes it and lights up the saved row. */
export function FormDisclosure({
  label,
  action,
  deleteButton,
  children,
}: FormDisclosureProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openedWithRef = useRef("");
  const isOpenedHereRef = useRef(false);
  const savedRowRef = useRef("");
  const [timesFilled, setTimesFilled] = useState(0);

  // A new or moved row is not in its place right after saving. This waits until it is.
  useEffect(() => {
    focusItem(savedRowRef.current);
    // Only once, not again when the counselor comes back to this page.
    savedRowRef.current = "";
  }, [timesFilled]);

  async function save(form: FormData) {
    const row = await action(form);
    dialogRef.current?.close();
    detailsRef.current?.removeAttribute("open");
    // This form can disappear with the save, and then the effect does not run.
    focusItem(row);
    savedRowRef.current = row;
    startTransition(() => setTimesFilled((times) => times + 1));
  }

  /** Everything in the form as one text, to see if something was changed. */
  function readForm() {
    return formRef.current ? JSON.stringify([...new FormData(formRef.current)]) : "";
  }

  function cancel() {
    if (readForm() === openedWithRef.current) discard();
    else dialogRef.current?.showModal();
  }

  function discard() {
    detailsRef.current?.removeAttribute("open");
    detailsRef.current?.querySelector("summary")?.focus();
  }

  return (
    <details
      ref={detailsRef}
      onToggle={(event) => {
        if (!event.currentTarget.open || !formRef.current) return;
        // The row can be newer than the fields, for example after a save in another tab.
        flushSync(() => setTimesFilled((times) => times + 1));
        openedWithRef.current = readForm();
        // A long text above the form can push it off the screen. "Add to feedback" opens it too,
        // and then the counselor stays at the highlight.
        if (isOpenedHereRef.current) scrollToItem(formRef.current, "nearest");
        isOpenedHereRef.current = false;
      }}
      className={`text-base ${deleteButton ? "col-span-full" : "mt-3 open:basis-full"}`}
    >
      <summary
        onClick={(event) => {
          // A second click closes the form, which is the same as Cancel.
          if (!detailsRef.current?.open) {
            isOpenedHereRef.current = true;
            return;
          }
          event.preventDefault();
          cancel();
        }}
        className={`${deleteButton ? cornerLink : plainButton} list-none`}
      >
        {label}
      </summary>
      <form
        ref={formRef}
        action={save}
        className="mt-3 space-y-4 rounded-card bg-calm p-4"
      >
        {/* The key fills the fields again each time the form opens. */}
        <Fragment key={timesFilled}>{children}</Fragment>
        <div className="flex flex-wrap gap-2">
          <SaveButton />
          <button
            type="button"
            onClick={cancel}
            className="min-h-11 cursor-pointer px-2 font-semibold text-brand underline-offset-4 hover:underline"
          >
            Cancel
          </button>
          {deleteButton}
        </div>
      </form>
      <ConfirmDialog
        ref={dialogRef}
        question="Discard your changes?"
        explanation="What you typed will not be saved."
        yes="Discard"
        no="Keep editing"
        onYes={discard}
      />
    </details>
  );
}
