import type { ReactNode } from "react";

type ItemSectionProps = { title: string; note: ReactNode; children: ReactNode };

export function ItemSection({ title, note, children }: ItemSectionProps) {
  return (
    <section className="not-first:mt-5">
      <h2 className="flex justify-between px-0.5 pb-2 text-sm font-semibold">
        {title} <span className="font-normal text-quiet">{note}</span>
      </h2>
      <ul className="space-y-2">{children}</ul>
    </section>
  );
}
