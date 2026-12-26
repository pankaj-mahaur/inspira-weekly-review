const scrollTime = 800;
let frame = 0;

/** Lights up an item and scrolls to it, after a link, a save or a delete. */
export function focusItem(id: string) {
  const item = document.getElementById(id);
  if (!item) return;
  item.tabIndex = -1;
  item.focus({ preventScroll: true });

  // The browser works out where the item belongs: in the middle, or at the top if it is tall.
  const from = scrollY;
  const isTall = item.offsetHeight > innerHeight / 2;
  item.scrollIntoView({ block: isTall ? "start" : "center" });

  const lessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lessMotion) return;
  const delay = scrollY === from ? 0 : scrollTime;
  scrollSlowly(item, from, scrollY);
  // Blinks twice when it has arrived. A save can ask twice, so an earlier blink stops.
  for (const blink of item.getAnimations()) blink.cancel();
  item.animate({ opacity: [1, 0.2, 1] }, { delay, duration: 500, iterations: 2 });
}

/** Browsers have no setting for the speed of a smooth scroll. */
function scrollSlowly(item: HTMLElement, from: number, to: number) {
  cancelAnimationFrame(frame);
  const start = performance.now();

  function step(now: number) {
    // Stops when the counselor leaves for another page.
    if (!item.checkVisibility()) return;
    const part = Math.min((now - start) / scrollTime, 1);
    // Starts and ends softly.
    const eased = (1 - Math.cos(Math.PI * part)) / 2;
    scrollTo(0, from + (to - from) * eased);
    if (part < 1) frame = requestAnimationFrame(step);
  }

  step(start);
}
