import Link from "next/link";
import type { ViewTab } from "@/components/dashboard/view-tabs";

/** On a wide screen these open the side panel. */
export function ViewButtons({ tabs }: { tabs: ViewTab[] }) {
  return (
    <nav aria-label="Side panel" className="flex gap-3 max-lg:hidden">
      {tabs.map(({ label, total, query }) => (
        <Link
          key={label}
          href={{ pathname: "/", query }}
          scroll={false}
          className="flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-card px-5 font-semibold text-brand hover:border-field"
        >
          {label} <span className="font-normal">{total}</span>
        </Link>
      ))}
    </nav>
  );
}
