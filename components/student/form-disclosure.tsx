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
  const savedRowRef = useRef("");
  const [saves, setSaves] = useState(0);

  // A new or moved row is not in its place right after saving. This waits until it is.
  useEffect(() => {
    focusItem(savedRowRef.current);
    // Only once, not again when the counselor comes back to this page.
    savedRowRef.current = "";
  }, [saves]);

  async function save(form: FormData) {
    const row = await action(form);
    detailsRef.current?.removeAttribute("open");
    // This form can disappear with the save, and then the effect does not run.
    focusItem(row);
    savedRowRef.current = row;
    startTransition(() => setSaves(saves + 1));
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
        <Fragment key={saves}>{children}</Fragment>
        <div className="flex justify-between">
          <SaveButton />
          {deleteButton}
        </div>
      </form>
    </details>
  );
}
