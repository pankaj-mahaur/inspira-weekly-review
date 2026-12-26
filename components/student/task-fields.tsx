import type { ReactNode } from "react";
import { DateField } from "@/components/ui/date-field";
import { Field, inputStyle } from "@/components/ui/field";
import { today } from "@/lib/dates";
import { type Task, waitingOnOptions } from "@/lib/types";

type TaskFieldsProps = {
  label: string;
  /** The task to edit. Without it, the fields are for a new task. */
  task?: Task;
  isRequired?: boolean;
  autoFocus?: boolean;
  /** A button at the end of the line. */
  children?: ReactNode;
};

export function TaskFields({
  label,
  task,
  isRequired,
  autoFocus,
  children,
}: TaskFieldsProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="grid gap-3 @lg:grid-flow-col @lg:grid-cols-[1fr_10rem_9rem]"
    >
      <Field label={label}>
        <input
          name="title"
          defaultValue={task?.title}
          required={isRequired}
          autoFocus={autoFocus}
          className={inputStyle}
        />
      </Field>
      <DateField
        label="Due date"
        name="dueOn"
        defaultValue={task?.dueOn ?? undefined}
        min={task ? "2000-01-01" : today()}
        max="2099-12-31"
      />
      <Field label="Waiting on">
        <select
          name="waitingOn"
          defaultValue={task?.waitingOn}
          className={inputStyle}
        >
          {waitingOnOptions.map((person) => (
            <option key={person} value={person}>
              {person === "Me" ? "You" : person}
            </option>
          ))}
        </select>
      </Field>
      {children}
    </div>
  );
}
