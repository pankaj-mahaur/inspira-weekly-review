"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { focusItem } from "@/components/student/focus-item";

type AnchorLinkProps = { anchor: string; className: string; children: ReactNode };

export function AnchorLink({ anchor, className, children }: AnchorLinkProps) {
  return (
    <Link
      href={`#${anchor}`}
      onClick={() => focusItem(anchor)}
      className={className}
    >
      {children}
    </Link>
  );
}
