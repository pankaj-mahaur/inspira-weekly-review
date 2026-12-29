import type { EssayReview, Place } from "@/lib/types";
import { findPassages } from "./find-passages.ts";
import { readCheck, readReview } from "./read-answer.ts";
import { type Agent, checker, missingNames, reviewer, ruleNames } from "./rules.ts";

/** Gives a text to one of the agents and returns its answer. */
export type Ask = (agent: Agent, text: string) => Promise<string>;

/** The reviewer writes notes, our code finds their places, and the checker drops the wrong ones. */
export async function reviewEssay(text: string, ask: Ask): Promise<EssayReview> {
  const review = readReview(await ask(reviewer, text));
  const { summary, fixFirst } = review;
  const missing = review.missing.filter((advice) => missingNames.includes(advice.text));
  const places: Place[] = findPassages(text, [
    ...review.places
      .filter(({ rule }) => ruleNames.includes(rule))
      .map(({ rule, ...place }) => ({ ...place, label: rule })),
    ...review.strong.map((place) => ({ ...place, label: "Strong moment", question: null })),
  ]);

  // Without this, the counselor would read that there is nothing to improve.
  if (review.places.length > 0 && !places.some(isToImprove)) {
    throw new Error("No quote of a place to improve is in the essay");
  }

  const notes = [
    { about: summary, line: `Summary | ${summary}` },
    ...(hasAdvice(fixFirst.text)
      ? [{ about: fixFirst, line: `Fix first | ${fixFirst.text}` }]
      : []),
    ...missing.map((advice) => ({ about: advice, line: `Missing | ${advice.text}` })),
    ...places.map((place) => ({
      about: place,
      line: `${place.label} | "${text.slice(place.start, place.end)}" | ${place.reason}`,
    })),
  ];
  const lines = notes.map(({ line }, index) => `${index + 1}. ${line}`).join("\n");
  const check = readCheck(await ask(checker, `ESSAY\n${text}\n\nNOTES\n${lines}`));

  // A note that the checker does not mention was not checked, so it is left out too.
  const kept = new Set(
    check.notes.filter(({ keep }) => keep).map(({ number }) => notes[number - 1]?.about),
  );
  const result = {
    summary: kept.has(summary) ? summary : null,
    fixFirst: kept.has(fixFirst) ? fixFirst : null,
    missing: missing.filter((advice) => kept.has(advice)),
    places: places.filter((place) => kept.has(place)),
  };

  // The same here: "nothing to improve" is only true when the checker looked at every note.
  const checked = new Set(check.notes.map(({ number }) => number));
  if (!needsWork(result) && notes.some((_, index) => !checked.has(index + 1))) {
    throw new Error("The checker skipped notes and kept nothing to improve");
  }
  return result;
}

function needsWork({ fixFirst, missing, places }: EssayReview) {
  return fixFirst !== null || missing.length > 0 || places.some(isToImprove);
}

function isToImprove({ question }: Place) {
  return question !== null;
}

/** The reviewer writes "Nothing" when the whole essay needs no change. */
function hasAdvice(text: string) {
  return text.trim() !== "" && !text.trim().startsWith("Nothing");
}
