import Link from "next/link";
import type { ComponentProps } from "react";

export function ItemLink({ className = "", ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={`block rounded-card border border-line bg-card px-3.5 py-3 text-sm shadow-xs hover:border-field ${className}`}
    />
  );
}
