"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** A tab can stay open overnight. Coming back to it loads the new day and the latest changes. */
export function RefreshOnReturn() {
  const router = useRouter();

  useEffect(() => {
    const refresh = () => {
      // Without a connection, a refresh would replace the page with an error.
      if (document.visibilityState === "visible" && navigator.onLine) router.refresh();
    };
    document.addEventListener("visibilitychange", refresh);
    return () => document.removeEventListener("visibilitychange", refresh);
  }, [router]);

  return null;
}
