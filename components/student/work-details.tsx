import { ReadText } from "@/components/student/read-text";
import { lengthText } from "@/lib/application";
import type { Activity, Statement } from "@/lib/types";

type WorkDetailsProps = { work: Statement | Activity; limit: number };

/** How far a statement or an activity is, the text to read and what the counselor said. */
export function WorkDetails({ work, limit }: WorkDetailsProps) {
  const { status, text, feedback } = work;
  const progress = "draft" in work ? `Draft ${work.draft} · ${status}` : status;

  return (
    <>
      {text ? (
        <ReadText text={text} className="flex flex-wrap items-center gap-x-3">
          <span className="text-quiet">
            {progress} ·{" "}
            <span className={text.length > limit ? "font-semibold text-attention-ink" : ""}>
              {lengthText(text, limit)}
            </span>
          </span>
        </ReadText>
      ) : (
        <p className="text-quiet">{progress} · No text recorded</p>
      )}
      {feedback && (
        <p className="text-base wrap-anywhere whitespace-pre-line">
          <span className="font-medium">Your feedback:</span> {feedback}
        </p>
      )}
    </>
  );
}
