/**
 * Finds the quotes of the AI in the essay. A quote that is not there is left out, because a
 * highlight on the wrong words is worse than none.
 */
export function findPassages<Note extends { quote: string }>(text: string, notes: Note[]) {
  const found: (Omit<Note, "quote"> & { start: number; end: number })[] = [];

  for (const { quote, ...note } of notes) {
    if (!quote.trim()) continue;
    const place = [...text.matchAll(pattern(quote))]
      .map(({ 0: words, index }) => ({ start: index, end: index + words.length }))
      .find(({ start, end }) => found.every((other) => end <= other.start || start >= other.end));
    if (place) found.push({ ...note, ...place });
  }
  return found;
}

/** The exact words. Only curly quotes and white space may differ. */
function pattern(quote: string) {
  const words = quote
    .trim()
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    .replace(/['‘’]/g, "['‘’]")
    .replace(/["“”]/g, '["“”]')
    .replace(/\s+/g, "\\s+");
  return new RegExp(words, "g");
}
