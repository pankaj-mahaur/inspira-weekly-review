/** With the student in it, because Next.js keeps earlier pages hidden in the document. */
export function placeId(studentId: number, index: number) {
  return `essay-${studentId}-place-${index}`;
}

/** Opens the essay at one highlight. The focus opens its card. */
export function showPlace(id: string) {
  const highlight = document.getElementById(id);
  if (!highlight) return;
  highlight.closest("details")?.setAttribute("open", "");
  // First and at once, because the card goes above a highlight that is still low on the screen.
  highlight.scrollIntoView({ block: "start" });
  highlight.focus({ preventScroll: true });
}
