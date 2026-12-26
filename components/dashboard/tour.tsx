"use client";

import { useSearchParams } from "next/navigation";
import { useSyncExternalStore } from "react";
import { TourPopup } from "@/components/dashboard/tour-popup";
import { isTourSeen, onTourSeenChange } from "@/lib/tour-seen";

/** Starts by itself on the first visit, but not over an open panel. */
export function Tour() {
  const isPanelOpen = useSearchParams().has("view");
  // The server cannot know, so it leaves the tour out.
  const isSeen = useSyncExternalStore(onTourSeenChange, isTourSeen, () => true);

  return !isSeen && !isPanelOpen && <TourPopup />;
}
