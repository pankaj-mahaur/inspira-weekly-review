import { Field, inputStyle } from "@/components/ui/field";
import { longestEssay } from "@/lib/forms";

export function NewDraftField() {
  return (
    <Field label="Paste the essay here">
      <textarea
        name="text"
        rows={10}
        required
        maxLength={longestEssay}
        className={inputStyle}
      />
    </Field>
  );
}
