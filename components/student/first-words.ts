/** Enough of a passage to recognise it. Without quotation marks, because it gets its own. */
export function firstWords(passage: string) {
  const words = passage.replaceAll(/["“”]/g, "").trim().split(/\s+/);
  return words.length > 6 ? `${words.slice(0, 6).join(" ")} ...` : words.join(" ");
}
