import { Field, inputStyle } from "@/components/ui/field";

export function NewDraftField() {
  return (
    <Field label="Paste the essay here">
      <textarea name="text" rows={10} required maxLength={10000} className={inputStyle} />
    </Field>
  );
}
