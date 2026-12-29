import {
  type Session,
  sessionStatuses,
  sessionTypes,
  type Task,
  waitingOnOptions,
} from "./types.ts";

/** A line end counts as one character. */
export const longestEssay = 10_000;

export type NewTask = Pick<Task, "title" | "dueOn" | "waitingOn">;
export type NewSession = Pick<Session, "startsAt" | "type" | "status" | "notes">;

/** One task for every title that is filled in. */
export function readTasks(form: FormData): NewTask[] {
  const dueDates = form.getAll("dueOn");
  const people = form.getAll("waitingOn");

  return form
    .getAll("title")
    .map((title, index) => ({
      title: String(title).trim(),
      dueOn: dueDates[index] ? readDate(dueDates[index]) : null,
      waitingOn: readOption(waitingOnOptions, people[index]),
    }))
    .filter(({ title }) => title);
}

export function readSession(form: FormData): NewSession {
  return {
    startsAt: readDate(`${form.get("date")} ${form.get("time")}`),
    type: readOption(sessionTypes, form.get("type")),
    ...readResult(form),
  };
}

export function readResult(form: FormData): Pick<Session, "status" | "notes"> {
  return {
    status: readOption(sessionStatuses, form.get("status")),
    notes: readText(form, "notes") || null,
  };
}

/** Empty when nothing was typed. */
export function readText(form: FormData, name: string) {
  return String(form.get(name) ?? "").trim();
}

export function readEssay(form: FormData) {
  const text = readText(form, "text");
  // A form sends every line end as two characters, but the field in the browser counts one.
  if (text.replaceAll("\r\n", "\n").length > longestEssay) throw new Error("Too long");
  return text;
}

// Our own forms only send valid dates and options. These stop anything else.
function readDate(value: FormDataEntryValue) {
  const date = String(value);
  const isWrittenRight = /^20\d\d-\d\d-\d\d( \d\d:\d\d)?$/.test(date);
  if (!isWrittenRight || Number.isNaN(Date.parse(date))) throw new Error("Not a date");
  return date;
}

function readOption<Option extends string>(
  options: readonly Option[],
  value: FormDataEntryValue | null,
) {
  const option = options.find((name) => name === value);
  if (!option) throw new Error("Not an option");
  return option;
}
