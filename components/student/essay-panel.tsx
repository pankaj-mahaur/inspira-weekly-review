import { addDraft, giveFeedback } from "@/actions/essays";
import { EssayReview } from "@/components/student/essay-review";
import { EssayText } from "@/components/student/essay-text";
import { FeedbackFields } from "@/components/student/feedback-fields";
import { FormDisclosure } from "@/components/student/form-disclosure";
import { NewDraftField } from "@/components/student/new-draft-field";
import { Panel } from "@/components/student/panel";
import { WriteEmail } from "@/components/student/write-email";
import { feedbackDraft } from "@/lib/reminder-email";
import type { StudentRecord } from "@/lib/types";

// AMCAS and AACOMAS, which most medical schools use, take no more than this.
const characterLimit = 5300;

/** Read the essay, write feedback, email it. */
export function EssayPanel({ student }: { student: StudentRecord }) {
  const { id, name, email, essay } = student;
  const progress = essay ? `Draft ${essay.draft}, ${essay.status.toLowerCase()}` : "None recorded";
  // A pasted line end can be two characters, but counts as one.
  const length = essay ? essay.text.replaceAll("\r\n", "\n").length : 0;

  return (
    <Panel id="essay" title="Essay" note={progress}>
      <p className="text-sm text-quiet">
        The student&apos;s personal statement: why they want to be a doctor
      </p>
      {length > characterLimit && (
        <p className="mt-3">
          The essay has {length.toLocaleString("en-US")} characters. AMCAS and AACOMAS take up to{" "}
          {characterLimit.toLocaleString("en-US")}.
        </p>
      )}
      {/* A newer draft starts without a review. */}
      {essay && <EssayReview key={essay.draft} essay={essay} />}
      {essay?.feedback && (
        <div className="mt-3 rounded-card bg-calm px-4 py-3">
          <h3 className="text-sm text-quiet">Your feedback</h3>
          <p className="wrap-anywhere whitespace-pre-line">{essay.feedback}</p>
        </div>
      )}
      {essay ? (
        <div className="flex flex-wrap gap-x-3">
          <EssayText essay={essay} />
          <FormDisclosure
            label={essay.feedback ? "Change feedback" : "Give feedback"}
            action={giveFeedback.bind(null, id)}
          >
            <FeedbackFields essay={essay} />
          </FormDisclosure>
          {essay.feedback && (
            <div className="mt-3">
              <WriteEmail
                // New feedback takes the place of an email that was started before it.
                key={essay.feedback}
                studentId={id}
                name={name}
                address={email}
                draft={feedbackDraft(name, essay)}
                label="Email feedback"
              />
            </div>
          )}
        </div>
      ) : (
        <FormDisclosure label="Add the essay" action={addDraft.bind(null, id)}>
          <NewDraftField />
        </FormDisclosure>
      )}
    </Panel>
  );
}
