import { SwitchLink } from "@/components/dashboard/switch-link";

export type ViewTab = {
  label: string;
  total?: number;
  view?: string;
};

type ViewTabsProps = {
  tabs: ViewTab[];
  scrollToTop?: boolean;
  className: string;
};

export function ViewTabs({ tabs, scrollToTop, className }: ViewTabsProps) {
  return (
    <nav aria-label="Views" data-tour="views" className={`flex ${className}`}>
      {tabs.map(({ label, total, view }) => (
        <SwitchLink
          key={label}
          view={view}
          scrollToTop={scrollToTop}
          className="flex min-h-12 -outline-offset-2 items-center gap-1.5 border-b-3 border-transparent font-medium text-quiet hover:text-ink aria-[current=true]:border-brand aria-[current=true]:text-brand"
        >
          {label} {total !== undefined && <span>{total}</span>}
        </SwitchLink>
      ))}
    </nav>
  );
}
