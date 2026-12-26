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
  label: string;
  /** Saves the form and returns the id of the saved row on the page. */
  action: (form: FormData) => Promise<string>;
  children: ReactNode;
};

/** A button that opens a form below it. Saving closes it and lights up the saved row. */
export function FormDisclosure({ label, action, children }: FormDisclosureProps) {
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
    <details ref={detailsRef} className="mt-3 text-base">
      <summary className={`${plainButton} list-none`}>{label}</summary>
      <form action={save} className="mt-3 space-y-4 rounded-card bg-calm p-4">
        {/* The key fills the fields again after each save. */}
        <Fragment key={savedRows.length}>{children}</Fragment>
        <SaveButton />
      </form>
    </details>
  );
}
