import { checker, reviewer, type Schema } from "./rules.ts";

/** What the reviewer answers. Same names as in its schema. */
export type Review = {
  outline: string[];
  summary: string;
  fixFirst: { text: string; question: string };
  missing: { text: string; question: string }[];
  places: { quote: string; rule: string; reason: string; question: string }[];
  strong: { quote: string; reason: string }[];
};

/** What the checker answers. Same names as in its schema. */
export type Check = { notes: { number: number; reason: string; keep: boolean }[] };

export const readReview = (answer: string) => read(answer, reviewer.schema) as Review;
export const readCheck = (answer: string) => read(answer, checker.schema) as Check;

/** Not every company that runs the model keeps to the schema, so the answer is checked here. */
function read(answer: string, schema: Schema) {
  const value = parse(answer);
  if (!fits(value, schema)) throw new Error("The answer has the wrong shape");
  return value;
}

function parse(answer: string): unknown {
  try {
    return JSON.parse(answer);
  } catch {
    // The error of JSON.parse repeats a part of the text, and an essay does not belong in the log.
    throw new Error("The answer is not JSON");
  }
}

function fits(value: unknown, schema: Schema): boolean {
  if (schema.type === "array") {
    return Array.isArray(value) && value.every((item) => fits(item, schema.items));
  }
  if (schema.type === "object") {
    if (typeof value !== "object" || value === null) return false;
    const fields = new Map(Object.entries(value));
    return Object.entries(schema.properties).every(([name, field]) =>
      fits(fields.get(name), field),
    );
  }
  if (schema.type === "integer") return Number.isInteger(value);
  return typeof value === schema.type;
}
