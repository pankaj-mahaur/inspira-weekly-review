"use client";

import { useSearchParams } from "next/navigation";
import { type ReactNode, useEffect, useRef } from "react";
import { dashboardAddress } from "@/lib/dashboard-address";

type SidePanelProps = { tabs: ReactNode; children: ReactNode };

export function SidePanel({ tabs, children }: SidePanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Narrow screens show the same list in the page, under the tabs.
    const wideScreen = matchMedia("(min-width: 64rem)");
    const openOnWideScreen = () => {
      if (wideScreen.matches) {
        dialog.showModal();
        // The open tab, or the heading of the summary, which has no tab.
        const start = dialog.querySelector<HTMLElement>("[aria-current=true], h2");
        start?.focus({ preventScroll: true });
      } else {
        dialog.close();
      }
    };

    openOnWideScreen();
    wideScreen.addEventListener("change", openOnWideScreen);
    return () => {
      wideScreen.removeEventListener("change", openOnWideScreen);
      dialog.close();
    };
  }, []);

  async function close() {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Slides out first, because the new address removes the panel.
    dialog.dataset.closing = "true";
    await Promise.allSettled(dialog.getAnimations().map(({ finished }) => finished));
    dialog.close();

    const filter = new URLSearchParams(searchParams);
    filter.delete("view");
    window.history.replaceState(null, "", dashboardAddress(filter));
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="This week"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        // The dark area around the panel belongs to the dialog itself.
        if (event.target === dialogRef.current) close();
      }}
      className="side-panel"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line pt-2 pr-3 pl-6">
          {tabs}
          <button
            onClick={close}
            className="min-h-11 cursor-pointer rounded-full px-3 font-semibold text-brand hover:bg-calm"
          >
            Close
          </button>
        </div>
        <div
          key={searchParams.get("view")}
          className="flex-1 overflow-y-auto overscroll-contain px-6 py-5"
        >
          {children}
        </div>
      </div>
    </dialog>
  );
}
