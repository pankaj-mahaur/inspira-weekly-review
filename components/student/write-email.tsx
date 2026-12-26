"use client";

import { useEffect, useId, useRef } from "react";
import { saveEmail } from "@/actions/emails";
import { plainButton } from "@/components/ui/button-styles";
import { Dialog } from "@/components/ui/dialog";
import { Field, inputStyle } from "@/components/ui/field";
import { SaveButton } from "@/components/ui/save-button";
import { readText } from "@/lib/forms";
import { mailLink } from "@/lib/mail-link";
import type { EmailDraft } from "@/lib/types";

type WriteEmailProps = {
  studentId: number;
  name: string;
  address: string;
  draft: EmailDraft;
};

/** A window with a ready draft. The counselor's own email program sends it. */
export function WriteEmail({ studentId, name, address, draft }: WriteEmailProps) {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const isTypedRef = useRef(false);

  // Next.js keeps a page that was left. A window open there would block the next page.
  useEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  function open() {
    // The draft can be newer than the fields, for example after a task was ticked.
    if (!isTypedRef.current) formRef.current?.reset();
    dialogRef.current?.showModal();
  }

  async function send(form: FormData) {
    const email = { subject: readText(form, "subject"), text: readText(form, "text") };
    // First, so the email also opens when saving fails.
    window.location.assign(mailLink(address, email));
    await saveEmail(studentId, email);
    dialogRef.current?.close();
  }

  return (
    <>
      <button type="button" onClick={open} className={plainButton}>
        Write email
      </button>
      <Dialog
        ref={dialogRef}
        aria-labelledby={id}
        aria-describedby={`${id}-more`}
        className="w-xl"
      >
        <h2 id={id} className="text-lg font-semibold">
          Email to {name}
        </h2>
        <p id={`${id}-more`} className="mt-1 text-quiet wrap-anywhere">
          To {address}, sent from your own email.
        </p>
        <form
          ref={formRef}
          action={send}
          onInput={() => {
            isTypedRef.current = true;
          }}
          onReset={() => {
            isTypedRef.current = false;
          }}
          className="mt-4 space-y-4"
        >
          <Field label="Subject">
            <input
              name="subject"
              required
              maxLength={100}
              defaultValue={draft.subject}
              className={inputStyle}
            />
          </Field>
          <Field label="Message">
            <textarea
              name="text"
              rows={10}
              required
              maxLength={1000}
              defaultValue={draft.text}
              className={inputStyle}
            />
          </Field>
          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className={plainButton}
            >
              Cancel
            </button>
            <SaveButton label="Open in my email" />
          </div>
        </form>
      </Dialog>
    </>
  );
}
