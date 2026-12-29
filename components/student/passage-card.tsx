import { type PointerEventHandler, useEffect, useRef } from "react";
import { AddToFeedback } from "@/components/student/add-to-feedback";
import { firstWords } from "@/components/student/first-words";
import { textLink } from "@/components/ui/text-link";
import type { Place } from "@/lib/types";

type PassageCardProps = {
  place: Place;
  passage: string;
  /** Only when there is another place to go to. */
  onNext?: () => void;
  onPointerEnter: PointerEventHandler;
  onPointerLeave: PointerEventHandler;
};

/** What the AI says about one highlight, right below it. */
export function PassageCard({ place, passage, onNext, ...pointer }: PassageCardProps) {
  const { label, reason, question } = place;
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    card?.showPopover();
    return () => card?.hidePopover();
  }, []);

  return (
    <div
      {...pointer}
      ref={cardRef}
      popover="manual"
      role="group"
      aria-label={label}
      // A click on its text keeps the focus in the card, so it stays open.
      tabIndex={-1}
      className="passage-card rounded-card border border-line bg-card px-4 pt-3 pb-1 text-base whitespace-normal text-ink shadow-lg"
    >
      <p className="font-semibold">{label}</p>
      <p className="mt-1">{reason}</p>
      {question && <p className="mt-2">Ask: {question}</p>}
      <div className="mt-1 flex flex-wrap items-center gap-x-4">
        {question && <AddToFeedback line={`"${firstWords(passage)}": ${question}`} />}
        {onNext && (
          <button
            type="button"
            onClick={onNext}
            className={`${textLink} ml-auto min-h-11 cursor-pointer text-sm`}
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}
