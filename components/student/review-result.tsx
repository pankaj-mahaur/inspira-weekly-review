import { AddToFeedback } from "@/components/student/add-to-feedback";
import { firstWords } from "@/components/student/first-words";
import { placeId, showPlace } from "@/components/student/show-place";
import { textLink } from "@/components/ui/text-link";
import type { EssayReview } from "@/lib/types";

type ReviewResultProps = { studentId: number; text: string; review: EssayReview };

/** What the AI says about the essay. */
export function ReviewResult({ studentId, text, review }: ReviewResultProps) {
  const { summary, fixFirst, missing } = review;
  const improve = review.places
    .map((place, index) => ({ ...place, index }))
    .filter(({ question }) => question);
  const isFine = !fixFirst && missing.length === 0 && improve.length === 0;

  return (
    <div className="rounded-card bg-calm px-4 py-3">
      <h3 className="text-sm text-quiet">AI review</h3>
      {summary && <p>{summary}</p>}
      {fixFirst && (
        <div className="mt-2">
          <p>
            <strong className="font-semibold">Fix first:</strong> {fixFirst.text}
          </p>
          <AddToFeedback line={fixFirst.question} />
        </div>
      )}
      {missing.map((advice) => (
        <div key={advice.text} className="flex flex-wrap items-center gap-x-4">
          <p>
            <strong className="font-semibold">Missing:</strong> {advice.text}
          </p>
          <AddToFeedback line={advice.question} />
        </div>
      ))}
      {improve.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-4">
          <p className="font-semibold">Places to improve:</p>
          {improve.map(({ index, label, start, end }) => (
            <button
              key={index}
              type="button"
              // The same label can be there twice.
              aria-label={`${label}: ${firstWords(text.slice(start, end))}`}
              onClick={() => showPlace(placeId(studentId, index))}
              className={`${textLink} min-h-11 cursor-pointer`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {isFine && <p className="mt-2">Nothing to improve was marked</p>}
      <p className="mt-1 text-sm text-quiet">Written by AI. Check it before you use it.</p>
    </div>
  );
}
