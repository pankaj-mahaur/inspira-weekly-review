"use client";

import { useEffect } from "react";
import { focusItem } from "@/components/student/focus-item";

/** Next.js scrolls before the student has loaded, so this finds the linked item after. */
export function FocusLinkedItem() {
  useEffect(() => {
    focusItem(location.hash.slice(1));
  }, []);

  return null;
}
