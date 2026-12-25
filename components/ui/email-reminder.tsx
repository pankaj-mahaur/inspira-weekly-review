"use client";

import { startTransition } from "react";
import { recordReminder } from "@/actions/students";
import { plainButton } from "@/components/ui/button-styles";

type EmailReminderProps = { studentId: number; name: string; href: string };

/** Opens a ready draft in the counselor's email app and notes the date. */
export function EmailReminder({ studentId, name, href }: EmailReminderProps) {
  return (
    <a
      href={href}
      onClick={() => startTransition(() => recordReminder(studentId))}
      className={plainButton}
    >
      Email reminder<span className="sr-only">: {name}</span>
    </a>
  );
}
