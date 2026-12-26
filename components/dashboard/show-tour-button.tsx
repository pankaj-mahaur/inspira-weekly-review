"use client";

import { textLink } from "@/components/ui/text-link";
import { setTourSeen } from "@/lib/tour-seen";

export function ShowTourButton() {
  return (
    <button
      type="button"
      onClick={() => {
        // The tour needs the whole list, without a filter or a panel.
        window.history.replaceState(null, "", "/");
        setTourSeen(false);
      }}
      className={`${textLink} -my-3 min-h-11 cursor-pointer text-sm`}
    >
      Show tour
    </button>
  );
}
