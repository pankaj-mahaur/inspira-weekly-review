import { Field, inputStyle } from "@/components/ui/field";
import { type Activity, progressOptions, type Statement } from "@/lib/types";

/** What the counselor says about a statement or an activity. */
export function ReviewFields({ work }: { work?: Statement | Activity }) {
  return (
    <>
      <Field label="Your feedback">
        <textarea
          name="feedback"
          rows={3}
          maxLength={800}
          defaultValue={work?.feedback ?? ""}
          className={inputStyle}
        />
      </Field>
      <Field label="Status">
        <select name="status" defaultValue={work?.status} className={inputStyle}>
          {progressOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </Field>
    </>
  );
}
