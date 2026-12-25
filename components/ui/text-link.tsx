import Link from "next/link";
import type { ComponentProps } from "react";

export function TextLink({ className = "", ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={`font-semibold text-brand underline-offset-4 hover:underline ${className}`}
    />
  );
}
