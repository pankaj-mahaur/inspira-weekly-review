"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { SidePanel } from "@/components/dashboard/side-panel";

type CurrentViewProps = {
  /** The to-dos, the dates and the summary, by their name in the address. */
  panels: Record<string, ReactNode>;
  panelTabs: ReactNode;
  children: ReactNode;
};

/** A wide screen shows a panel next to the students, a phone shows it in their place. */
export function CurrentView({ panels, panelTabs, children }: CurrentViewProps) {
  const panel = panels[useSearchParams().get("view") ?? ""];

  return (
    <>
      {panel && (
        <>
          <div className="lg:hidden">{panel}</div>
          <SidePanel tabs={panelTabs}>{panel}</SidePanel>
        </>
      )}
      <div className={panel ? "max-lg:hidden" : ""}>{children}</div>
    </>
  );
}
