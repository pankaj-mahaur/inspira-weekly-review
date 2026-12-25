import Link from "next/link";

export type ViewTab = {
  label: string;
  total?: number;
  query: { view?: string; [filter: string]: string | string[] | undefined };
};

type ViewTabsProps = {
  tabs: ViewTab[];
  selected: string | string[] | undefined;
  scroll: boolean;
  className: string;
};

export function ViewTabs({ tabs, selected, scroll, className }: ViewTabsProps) {
  return (
    <nav aria-label="Views" className={`flex ${className}`}>
      {tabs.map(({ label, total, query }) => (
        <Link
          key={label}
          href={{ pathname: "/", query }}
          scroll={scroll}
          aria-current={query.view === selected}
          className="flex min-h-12 -outline-offset-2 items-center gap-1.5 border-b-3 border-transparent font-medium text-quiet hover:text-ink aria-[current=true]:border-brand aria-[current=true]:text-brand"
        >
          {label} {total !== undefined && <span>{total}</span>}
        </Link>
      ))}
    </nav>
  );
}
