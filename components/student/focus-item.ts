/** Scrolls smoothly to an item and lights it up. Only a link does this, not a click on the item. */
export function focusItem(id: string) {
  const item = document.getElementById(id);
  if (!item) return;
  item.tabIndex = -1;
  item.focus({ preventScroll: true });

  const lessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  item.scrollIntoView({ behavior: lessMotion ? "instant" : "smooth" });
}
