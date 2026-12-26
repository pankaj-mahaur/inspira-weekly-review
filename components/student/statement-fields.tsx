import { ReviewFields } from "@/components/student/review-fields";
import { Field, inputStyle } from "@/components/ui/field";
import type { Statement } from "@/lib/types";

/** Empty for a first draft. */
export function StatementFields({ statement }: { statement?: Statement }) {
  return (
    <>
      <Field label="Draft number">
        <input
          type="number"
          name="draft"
          min={1}
          max={99}
          required
          defaultValue={statement?.draft ?? 1}
          className={`${inputStyle} max-w-28`}
        />
      </Field>
      <Field label="Draft">
        <textarea
          name="text"
          rows={10}
          // More than AMCAS allows, so a long draft can still be pasted.
          maxLength={10000}
          defaultValue={statement?.text ?? ""}
          className={inputStyle}
        />
      </Field>
      <ReviewFields work={statement} />
    </>
  );
}
