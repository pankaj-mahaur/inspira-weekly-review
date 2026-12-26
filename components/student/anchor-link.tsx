"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { focusItem } from "@/components/student/focus-item";

type AnchorLinkProps = { anchor: string; className: string; children: ReactNode };

/**
 * A link to an item on the same page. Next.js would jump there, so focusItem does the scrolling.
 * It replaces the address, so Back still leads to the previous page.
 */
export function AnchorLink({ anchor, className, children }: AnchorLinkProps) {
  return (
    <Link
      href={`#${anchor}`}
      replace
      scroll={false}
      onClick={() => focusItem(anchor)}
      className={className}
    >
      {children}
    </Link>
  );
}
