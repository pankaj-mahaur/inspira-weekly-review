"use client";

import { useEffect, useId, useRef, useState } from "react";
import { mainButton } from "@/components/ui/button-styles";
import { textLink } from "@/components/ui/text-link";
import { setTourSeen } from "@/lib/tour-seen";

/** The target is the data-tour name of the section that a step explains. */
const allSteps = [
  {
    target: "groups",
    title: "Start with the red ones",
    text: "Your students are already sorted. “Needs attention” means something is late, missed or due very soon.",
  },
  {
    target: "student",
    title: "See why, and what to do next",
    text: "The colored lines say why a student needs you, with the next step below. Click a name to open the student.",
  },
  {
    target: "review",
    title: "Tick them off as you go",
    text: "Press “Mark reviewed” when you are done with a student. Everyone starts fresh on Monday.",
  },
  {
    target: "views",
    title: "What you owe, and what is coming",
    text: "“My to-dos” is your own work for all students. “Coming up” shows the next dates.",
  },
  {
    target: "next",
    title: "Ready? Start here",
    text: "“Next” at the top right always opens the most urgent student you have not reviewed yet.",
  },
];

/** Some sections exist twice, for a phone and for a wide screen. This finds the one on screen. */
function findSection(page: Element | null | undefined, target: string) {
  const sections = page?.querySelectorAll<HTMLElement>(`[data-tour=${target}]`) ?? [];
  return [...sections].find((section) => section.checkVisibility());
}

export function TourPopup() {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [steps, setSteps] = useState<typeof allSteps>([]);
  const [index, setIndex] = useState(0);
  const step = steps.at(index);
  const isLast = index === steps.length - 1;

  function endTour() {
    // Closing first gives the focus back to where it was.
    dialogRef.current?.close();
    setTourSeen(true);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    // A phone has no Next button, and a search can hide all students.
    const page = dialog?.closest("main");
    setSteps(allSteps.filter(({ target }) => findSection(page, target)));
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    const section = step && findSection(dialogRef.current?.closest("main"), step.target);
    if (!section) return;

    // The styles of the popup and its frame follow the element with this name.
    section.style.setProperty("anchor-name", "--tour");
    const lessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ block: "nearest", behavior: lessMotion ? "auto" : "smooth" });
    return () => {
      section.style.removeProperty("anchor-name");
    };
  }, [step]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={id}
      aria-describedby={`${id}-text`}
      onCancel={endTour}
      className="size-full max-h-none max-w-none bg-transparent text-ink backdrop:bg-transparent"
    >
      <div className="tour-frame" />
      {step && (
        <div className="tour-card rounded-card bg-card p-5 shadow-lg">
          <div aria-live="polite">
            <p className="text-sm text-quiet">
              {index + 1} of {steps.length}
            </p>
            <h2 id={id} className="mt-0.5 text-lg font-semibold">
              {step.title}
            </h2>
            <p id={`${id}-text`} className="mt-1">
              {step.text}
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between">
            {!isLast && (
              <button
                type="button"
                onClick={endTour}
                className={`${textLink} min-h-11 cursor-pointer`}
              >
                Skip tour
              </button>
            )}
            <button
              type="button"
              autoFocus
              onClick={isLast ? endTour : () => setIndex(index + 1)}
              className={`${mainButton} ml-auto min-w-24`}
            >
              {isLast ? "Done" : "Next"}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
