import type { ReactNode } from "react";
import { StudentLink } from "@/components/ui/student-link";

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
      <StudentLink
        href={href}
        className="flex flex-1 items-baseline rounded-card px-3.5 py-3 text-pretty"
      >
        {children}
      </StudentLink>
      {after}
    </li>
  );
}
