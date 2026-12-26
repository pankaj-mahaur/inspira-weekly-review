"use client";

import { useSearchParams } from "next/navigation";
import { startTransition, useOptimistic } from "react";
import { dashboardAddress } from "@/lib/dashboard-address";

export function StudentSearch() {
  const query = useSearchParams().get("q") ?? "";
  // Shows every letter at once, because Next.js reads the new address a moment later.
  const [text, setText] = useOptimistic(query);

  function search(value: string) {
    startTransition(() => {
      setText(value);
      const params = new URLSearchParams(value ? { q: value } : {});
      window.history.replaceState(null, "", dashboardAddress(params));
    });
  }

  return (
    <input
      type="search"
      aria-label="Find a student"
      placeholder="Find a student"
      autoComplete="off"
      spellCheck={false}
      value={text}
      onChange={(event) => search(event.target.value)}
      className="h-11 w-full rounded-full border border-field bg-card px-4 placeholder:text-quiet lg:max-w-90"
    />
  );
}
