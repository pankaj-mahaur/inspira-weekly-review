import type { ReactNode } from "react";

type PanelRowProps = { id: string; columns?: string; children: ReactNode };

/** One row of a panel, such as a task or a note. It lights up when a link points to it. */
export function PanelRow({ id, columns = "", children }: PanelRowProps) {
  return (
    <li
      id={id}
      className={`relative -mx-2 grid gap-x-4 gap-y-1 border-t border-line px-2 py-3 text-sm first:border-t-0 focus:rounded-lg focus:bg-selected @lg:items-baseline ${columns}`}
    >
      {children}
    </li>
  );
}
