"use client";

import { useFormStatus } from "react-dom";
import { mainButton } from "@/components/ui/button-styles";

/** Disabled while saving, so a double click does not save twice. */
export function SaveButton({ label = "Save" }: { label?: string }) {
  const { pending } = useFormStatus();

  return (
    <button disabled={pending} className={mainButton}>
      {pending ? "Saving..." : label}
    </button>
  );
}
