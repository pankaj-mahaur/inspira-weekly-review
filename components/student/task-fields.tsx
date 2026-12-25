import { Field, inputStyle } from "@/components/ui/field";
import { TODAY } from "@/lib/dates";
import { waitingOnOptions } from "@/lib/types";

type TaskFieldsProps = { label: string; isRequired?: boolean; autoFocus?: boolean };

export function TaskFields({ label, isRequired, autoFocus }: TaskFieldsProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="grid gap-3 @lg:grid-cols-[1fr_10rem_9rem]"
    >
      <Field label={label}>
        <input
          name="title"
          required={isRequired}
          autoFocus={autoFocus}
          className={inputStyle}
        />
      </Field>
      <Field label="Due date">
        <input
          name="dueOn"
          type="date"
          min={TODAY}
          max="2099-12-31"
          className={inputStyle}
        />
      </Field>
      <Field label="Waiting on">
        <select name="waitingOn" className={inputStyle}>
          {waitingOnOptions.map((person) => (
            <option key={person} value={person}>
              {person === "Me" ? "You" : person}
            </option>
          ))}
        </select>
      </Field>
    </div>
  );
}
