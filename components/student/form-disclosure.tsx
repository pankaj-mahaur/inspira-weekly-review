"use client";

import {
  Fragment,
  type ReactNode,
  startTransition,
  useEffect,
  useRef,
  useState,
} from "react";
import { focusItem } from "@/components/student/focus-item";
import { plainButton } from "@/components/ui/button-styles";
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
  const [savedRows, setSavedRows] = useState<string[]>([]);

  useEffect(() => {
    const lastRow = savedRows.at(-1);
    if (lastRow) focusItem(lastRow);
  }, [savedRows]);

  async function save(form: FormData) {
    const row = await action(form);
    detailsRef.current?.removeAttribute("open");
    focusItem(row);
    // A new row is not on the page yet. This waits until it is.
    startTransition(() => setSavedRows([...savedRows, row]));
  }

  return (
    <details
      ref={detailsRef}
      className={`text-base ${deleteButton ? "col-span-full" : "mt-3"}`}
    >
      <summary className={`${deleteButton ? cornerLink : plainButton} list-none`}>
        {label}
      </summary>
      <form action={save} className="mt-3 space-y-4 rounded-card bg-calm p-4">
        {/* The key fills the fields again after each save. */}
        <Fragment key={savedRows.length}>{children}</Fragment>
        <div className="flex justify-between">
          <SaveButton />
          {deleteButton}
        </div>
      </form>
    </details>
  );
}
