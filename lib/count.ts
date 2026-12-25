/** "1 school", "2 schools". */
export function count(n: number, word: string) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}
