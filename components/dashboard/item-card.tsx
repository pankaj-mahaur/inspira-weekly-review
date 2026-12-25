import Link from "next/link";
import type { ReactNode } from "react";

type ItemCardProps = {
  href: string;
  before?: ReactNode;
  after?: ReactNode;
  children: ReactNode;
};

export function ItemCard({ href, before, after, children }: ItemCardProps) {
  return (
    <li className="flex rounded-card border border-line bg-card text-sm shadow-xs hover:border-field">
      {before}
      <Link href={href} className="flex flex-1 items-baseline rounded-card px-3.5 py-3 text-pretty">
        {children}
      </Link>
      {after}
    </li>
  );
}
