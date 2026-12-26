import { ReviewFields } from "@/components/student/review-fields";
import { Field, inputStyle } from "@/components/ui/field";
import type { Activity } from "@/lib/types";

/** Empty for a new activity. */
export function ActivityFields({ activity }: { activity?: Activity }) {
  return (
    <>
      <Field label="Activity">
        <input name="title" required defaultValue={activity?.title} className={inputStyle} />
      </Field>
      <Field label="Description">
        <textarea
          name="text"
          rows={5}
          // More than AMCAS allows, so a long text can still be pasted.
          maxLength={3000}
          defaultValue={activity?.text ?? ""}
          className={inputStyle}
        />
      </Field>
      <label className="flex min-h-11 cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          name="isMostMeaningful"
          defaultChecked={activity?.isMostMeaningful === 1}
          className="size-5 accent-brand"
        />
        One of the 3 most meaningful
      </label>
      <ReviewFields work={activity} />
    </>
  );
}
