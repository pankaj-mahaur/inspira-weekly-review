import type { ReactNode } from "react";

type PanelProps = {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
};

/** The id lets a link from another panel or the dashboard open this one. */
export function Panel({ id, title, note, children }: PanelProps) {
  return (
    <section
      id={id}
      className="@container rounded-card border border-line bg-card p-5 shadow-xs focus:border-brand lg:px-6"
    >
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-sm text-quiet">{note}</p>
      </div>
      {children}
    </section>
  );
}
