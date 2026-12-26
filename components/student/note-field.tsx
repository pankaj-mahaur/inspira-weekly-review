import { Field, inputStyle } from "@/components/ui/field";

/** Empty for a new note. */
export function NoteField({ text }: { text?: string }) {
  return (
    <Field label="Note">
      <textarea
        name="text"
        rows={3}
        required
        maxLength={1000}
        defaultValue={text}
        className={inputStyle}
      />
    </Field>
  );
}
