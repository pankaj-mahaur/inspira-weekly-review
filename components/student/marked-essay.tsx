"use client";

import { Fragment, type PointerEvent, useEffect, useRef, useState } from "react";
import { PassageCard } from "@/components/student/passage-card";
import { placeId, showPlace } from "@/components/student/show-place";
import type { Place } from "@/lib/types";

type MarkedEssayProps = { studentId: number; text: string; places: Place[] };

const improveStyle = "bg-soon decoration-soon-ink decoration-dashed";
const strongStyle = "bg-selected decoration-selected-ink";

/** The essay with its highlights. Only colours and lines, so the text never moves. */
export function MarkedEssay({ studentId, text, places }: MarkedEssayProps) {
  const [openPlace, setOpenPlace] = useState<number | null>(null);
  const essayRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef(0);

  const inOrderOfText = places
    .map((place, index) => ({ place, index }))
    .toSorted((a, b) => a.place.start - b.place.start);

  useEffect(() => {
    if (openPlace === null) return;

    function closeWithEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      // The focus goes back to the highlight when it was in the card.
      const card = document.activeElement?.closest<HTMLElement>(".passage-card");
      if (card?.previousElementSibling instanceof HTMLElement) card.previousElementSibling.focus();
      setOpenPlace(null);
    }

    function closeWithClickBeside({ target }: Event) {
      if (target instanceof Element && target.closest(".passage-card, [data-highlight]")) return;
      setOpenPlace(null);
    }

    document.addEventListener("keydown", closeWithEscape);
    document.addEventListener("pointerdown", closeWithClickBeside);
    return () => {
      clearTimeout(timerRef.current);
      document.removeEventListener("keydown", closeWithEscape);
      document.removeEventListener("pointerdown", closeWithClickBeside);
    };
  }, [openPlace]);

  /** A finger opens a card with a tap, and has nothing to do with pointing. */
  function openSoon({ pointerType }: PointerEvent, index: number) {
    if (pointerType === "touch") return;
    clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setOpenPlace(index), 150);
  }

  /** Leaves time to move the pointer from the highlight to the card. */
  function closeSoon({ pointerType }: PointerEvent) {
    if (pointerType === "touch") return;
    clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      // Stays open for someone who clicked it or uses the keyboard.
      if (!essayRef.current?.contains(document.activeElement)) setOpenPlace(null);
    }, 400);
  }

  return (
    <div
      ref={essayRef}
      onBlur={({ currentTarget, relatedTarget }) => {
        if (!currentTarget.contains(relatedTarget)) setOpenPlace(null);
      }}
      className="wrap-anywhere whitespace-pre-line"
    >
      {inOrderOfText.map(({ place, index }, position) => {
        const passage = text.slice(place.start, place.end);
        const isOpen = index === openPlace;

        return (
          <Fragment key={index}>
            {text.slice(inOrderOfText[position - 1]?.place.end ?? 0, place.start)}
            {/* A real button cannot run over several lines. */}
            <span
              id={placeId(studentId, index)}
              data-highlight
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              onFocus={() => setOpenPlace(index)}
              onClick={() => setOpenPlace(index)}
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                setOpenPlace(index);
              }}
              // Not when it enters, because text that scrolls past a resting pointer enters too.
              onPointerMove={(event) => openSoon(event, index)}
              onPointerLeave={closeSoon}
              style={{ anchorName: isOpen ? "--passage" : undefined }}
              className={`cursor-pointer underline decoration-2 underline-offset-4 ${place.question ? improveStyle : strongStyle}`}
            >
              {passage}
            </span>
            {isOpen && (
              <PassageCard
                place={place}
                passage={passage}
                onNext={
                  places.length > 1
                    ? () => showPlace(placeId(studentId, (index + 1) % places.length))
                    : undefined
                }
                onPointerEnter={() => clearTimeout(timerRef.current)}
                onPointerLeave={closeSoon}
              />
            )}
          </Fragment>
        );
      })}
      {text.slice(inOrderOfText.at(-1)?.place.end ?? 0)}
    </div>
  );
}
