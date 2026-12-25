"use client";

import { useRouter } from "next/navigation";
import { startTransition, useOptimistic } from "react";

export function StudentSearch({ query }: { query: string }) {
  const router = useRouter();
  // Shows every letter at once, while the server is still finding the students.
  const [text, setText] = useOptimistic(query);

  function search(value: string) {
    startTransition(() => {
      setText(value);
      router.replace(value ? `/?q=${encodeURIComponent(value)}` : "/");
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
