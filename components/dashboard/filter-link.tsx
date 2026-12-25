import Link from "next/link";
import type { ReactNode } from "react";

type FilterLinkProps = {
  filter: { group?: string; stage?: string };
  isSelected: boolean;
  className: string;
  children: ReactNode;
};

/** Shows only some of the students. The filter lives in the address, so Back works. */
export function FilterLink({ filter, isSelected, className, children }: FilterLinkProps) {
  return (
    <Link
      href={{ pathname: "/", query: filter }}
      scroll={false}
      aria-current={isSelected}
      className={`border hover:border-field aria-[current=true]:border-brand aria-[current=true]:bg-selected aria-[current=true]:text-selected-ink ${className}`}
    >
      {children}
    </Link>
  );
}
