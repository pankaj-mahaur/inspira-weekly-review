"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { dashboardAddress } from "@/lib/dashboard-address";

type SwitchLinkProps = {
  /** Shows only some of the students. Without it, the filter stays as it is. */
  filter?: { group: string } | { stage: string } | Record<string, never>;
  /** Opens the to-dos, the dates or the summary. Without it, the list of students. */
  view?: string;
  scrollToTop?: boolean;
  className: string;
  children: ReactNode;
};

/**
 * Switches what the dashboard shows. All students are already on the page, so it only
 * changes the address and does not wait for the server. Back and refresh still work.
 */
export function SwitchLink({
  filter,
  view = "",
  scrollToTop,
  className,
  children,
}: SwitchLinkProps) {
  const current = new URLSearchParams(useSearchParams());
  const currentView = current.get("view") ?? "";
  current.delete("view");

  const next = new URLSearchParams(filter ?? current);
  const isCurrent = filter ? `${next}` === `${current}` : view === currentView;
  if (view) next.set("view", view);
  const address = dashboardAddress(next);

  return (
    <Link
      href={address}
      prefetch={false}
      aria-current={isCurrent}
      onNavigate={(event) => {
        event.preventDefault();
        if (address !== location.pathname + location.search) {
          window.history.pushState(null, "", address);
        }
        if (scrollToTop) scrollTo(0, 0);
      }}
      className={className}
    >
      {children}
    </Link>
  );
}
