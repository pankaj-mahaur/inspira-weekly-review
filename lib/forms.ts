import {
  type Activity,
  progressOptions,
  type Session,
  sessionStatuses,
  sessionTypes,
  type Statement,
  type Task,
  waitingOnOptions,
} from "./types.ts";

export type NewTask = Pick<Task, "title" | "dueOn" | "waitingOn">;
export type NewSession = Pick<Session, "startsAt" | "type" | "status" | "notes">;
export type NewStatement = Omit<Statement, "studentId">;
export type NewActivity = Omit<Activity, "id" | "studentId">;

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

export function readStatement(form: FormData): NewStatement {
  const draft = Number(form.get("draft"));
  if (!Number.isInteger(draft) || draft < 1) throw new Error("Not a draft number");
  return { draft, ...readWork(form) };
}

export function readActivity(form: FormData): NewActivity {
  return {
    title: readText(form, "title"),
    isMostMeaningful: form.has("isMostMeaningful") ? 1 : 0,
    ...readWork(form),
  };
}

function readWork(form: FormData) {
  return {
    status: readOption(progressOptions, form.get("status")),
    text: readText(form, "text") || null,
    feedback: readText(form, "feedback") || null,
  };
}

/** Empty when nothing was typed. */
export function readText(form: FormData, name: string) {
  // Browsers send each line break as two characters, and that would count twice.
  return String(form.get(name) ?? "").replaceAll("\r\n", "\n").trim();
}

// Our own forms only send valid dates and options. These stop anything else.
function readDate(value: FormDataEntryValue) {
  if (Number.isNaN(Date.parse(String(value)))) throw new Error("Not a date");
  return String(value);
}

function readOption<Option extends string>(
  options: readonly Option[],
  value: FormDataEntryValue | null,
) {
  const option = options.find((name) => name === value);
  if (!option) throw new Error("Not an option");
  return option;
}
