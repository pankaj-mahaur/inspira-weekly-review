import { addDraft } from "@/actions/essays";
import { FormDisclosure } from "@/components/student/form-disclosure";
import { MarkedEssay } from "@/components/student/marked-essay";
import { NewDraftField } from "@/components/student/new-draft-field";
import { plainButton } from "@/components/ui/button-styles";
import type { ReviewedEssay } from "@/lib/types";

/** The essay opens below its button. A newer draft is added right after it. */
export function EssayText({ essay }: { essay: ReviewedEssay }) {
  return (
    <details className="group/essay mt-3 open:basis-full">
      <summary className={`${plainButton} list-none`}>
        <span className="group-open/essay:hidden">Read essay</span>
        <span className="hidden group-open/essay:inline">Close essay</span>
      </summary>
      <div className="mt-3 rounded-card bg-calm p-4">
        <MarkedEssay
          studentId={essay.studentId}
          text={essay.text}
          places={essay.review?.places ?? []}
        />
        <FormDisclosure
          label="Add a newer draft"
          action={addDraft.bind(null, essay.studentId)}
        >
          <NewDraftField />
        </FormDisclosure>
      </div>
    </details>
  );
}
