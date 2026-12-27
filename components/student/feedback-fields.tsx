import { Field, inputStyle } from "@/components/ui/field";
import type { Essay } from "@/lib/types";

export function FeedbackFields({ essay }: { essay: Essay }) {
  return (
    <>
      <Field label="What should the student improve?">
        <textarea
          name="feedback"
          rows={4}
          // Has to fit into an email, which takes 1,000 characters.
          maxLength={800}
          defaultValue={essay.feedback ?? ""}
          className={inputStyle}
        />
      </Field>
      <label className="flex min-h-11 cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          name="isReady"
          defaultChecked={essay.status === "Ready"}
          className="size-5 accent-brand"
        />
        The essay is ready
      </label>
    </>
  );
}
