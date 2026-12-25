"use client";

import { startTransition } from "react";
import { recordReminder } from "@/actions/students";
import { plainButton } from "@/components/ui/button-styles";

/** Opens a ready draft in the counselor's email app and notes the date. */
export function EmailReminder({ studentId, href }: { studentId: number; href: string }) {
  return (
    <a
      href={href}
      onClick={() => startTransition(() => recordReminder(studentId))}
      className={plainButton}
    >
      Email reminder
    </a>
  );
}
