// What AMCAS allows, the application most MD schools use.
export const statementLimit = 5300;
export const activityLimit = 700;

export function lengthText(text: string, limit: number) {
  const length = `${text.length.toLocaleString("en-US")} of ${limit.toLocaleString("en-US")} characters`;
  const over = text.length - limit;
  return over > 0 ? `${length}, cut ${over.toLocaleString("en-US")}` : length;
}
