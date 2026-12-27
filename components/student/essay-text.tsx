import { addDraft } from "@/actions/essays";
import { FormDisclosure } from "@/components/student/form-disclosure";
import { NewDraftField } from "@/components/student/new-draft-field";
import { plainButton } from "@/components/ui/button-styles";
import type { Essay } from "@/lib/types";

/** The essay opens below its button. A newer draft is added right after it. */
export function EssayText({ essay }: { essay: Essay }) {
  return (
    <details className="group/essay mt-3 open:basis-full">
      <summary className={`${plainButton} list-none`}>
        <span className="group-open/essay:hidden">Read essay</span>
        <span className="hidden group-open/essay:inline">Close essay</span>
      </summary>
      <div className="mt-3 rounded-card bg-calm p-4">
        <p className="wrap-anywhere whitespace-pre-line">{essay.text}</p>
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
