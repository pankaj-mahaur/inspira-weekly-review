"use client";

import { startTransition } from "react";
import { saveEmail } from "@/actions/emails";
import { plainButton } from "@/components/ui/button-styles";
import { mailLink } from "@/lib/mail-link";
import type { EmailDraft } from "@/lib/types";

type EmailReminderProps = {
  studentId: number;
  name: string;
  address: string;
  draft: EmailDraft;
};

/** One click opens the ready draft in the counselor's own email program and keeps it. */
export function EmailReminder({ studentId, name, address, draft }: EmailReminderProps) {
  return (
    <a
      href={mailLink(address, draft)}
      onClick={() => startTransition(() => saveEmail(studentId, draft))}
      className={plainButton}
    >
      Email reminder<span className="sr-only">: {name}</span>
    </a>
  );
}
