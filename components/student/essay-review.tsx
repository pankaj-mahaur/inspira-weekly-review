"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ReviewResult } from "@/components/student/review-result";
import { plainButton } from "@/components/ui/button-styles";
import type { ReviewedEssay } from "@/lib/types";

/** The button that asks the AI for a review, and then the review. */
export function EssayReview({ essay }: { essay: ReviewedEssay }) {
  const { studentId, text, review } = essay;
  const router = useRouter();
  const [status, setStatus] = useState<"ready" | "waiting" | "saved" | "failed">("ready");
  const isMissing = status === "saved" && !review;

  // Also runs when the counselor comes back to a page that was left while waiting.
  useEffect(() => {
    if (isMissing) router.refresh();
  }, [isMissing, router]);

  async function askForReview() {
    setStatus("waiting");
    try {
      const response = await fetch("/api/essay-review", {
        method: "POST",
        body: JSON.stringify({ studentId }),
      });
      setStatus(response.ok ? "saved" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  const isWaiting = !review && (status === "waiting" || status === "saved");

  return (
    <div className="mt-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {!review && (
          // Not "disabled", because then someone with a keyboard would lose their place.
          <button
            type="button"
            aria-disabled={isWaiting}
            onClick={isWaiting ? undefined : askForReview}
            className={`${plainButton} aria-disabled:cursor-default aria-disabled:opacity-60`}
          >
            {status === "failed" ? "Try again" : "Review with AI"}
          </button>
        )}
        <p role="status" className="text-quiet">
          {isWaiting && "AI is reading the essay. This takes a few seconds."}
          {!review && status === "failed" && "The review did not work."}
          {review && status === "saved" && <span className="sr-only">The review is ready.</span>}
        </p>
      </div>
      {review && <ReviewResult studentId={studentId} text={text} review={review} />}
    </div>
  );
}
