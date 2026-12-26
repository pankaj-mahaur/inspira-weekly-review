"use client";

import Link from "next/link";
import { type ComponentProps, useState } from "react";

/** A link to a student. It loads the page as soon as the counselor points at it. */
export function StudentLink(props: ComponentProps<typeof Link>) {
  const [isLikely, setIsLikely] = useState(false);
  const loadAhead = () => setIsLikely(true);

  return (
    <Link
      {...props}
      prefetch={isLikely ? true : "auto"}
      onMouseEnter={loadAhead}
      onTouchStart={loadAhead}
      onFocus={loadAhead}
    />
  );
}
