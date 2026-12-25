// The sample records are written around this day, so the app always shows it as today.
export const TODAY = "2026-12-25";

const DAY = 24 * 60 * 60 * 1000;

/** Negative when the date has passed. Takes a date or a session time. */
export function daysFromToday(date: string) {
  return (Date.parse(date.slice(0, 10)) - Date.parse(TODAY)) / DAY;
}

export function addDays(date: string, days: number) {
  return new Date(Date.parse(date) + days * DAY).toISOString().slice(0, 10);
}

/** "2026-12-16" becomes "Dec 16". */
export function shortDate(date: string) {
  return new Date(date.slice(0, 10)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
