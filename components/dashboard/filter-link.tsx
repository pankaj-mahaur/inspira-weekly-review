import type { ComponentProps } from "react";
import { SwitchLink } from "@/components/dashboard/switch-link";

/** A button that shows only some of the students, and is coloured while it does. */
export function FilterLink({ className, ...props }: ComponentProps<typeof SwitchLink>) {
  return (
    <SwitchLink
      {...props}
      className={`border hover:border-field aria-[current=true]:border-brand aria-[current=true]:bg-selected aria-[current=true]:text-selected-ink ${className}`}
    />
  );
}
