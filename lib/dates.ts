import { count } from "./count.ts";

// The sample records are written around this day, so the app always shows it as today.
export const TODAY = "2026-12-25";

const DAY = 24 * 60 * 60 * 1000;

/** Negative when the date has passed. Takes a date or a session time. */
export function daysFromToday(date: string) {
  return (Date.parse(date.slice(0, 10)) - Date.parse(TODAY)) / DAY;
}

/** "today", "in 12 days" or "3 days ago". */
export function distance(date: string) {
  const days = daysFromToday(date);
  if (days === 0) return "today";
  return days > 0 ? `in ${count(days, "day")}` : `${count(-days, "day")} ago`;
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

/** "2026-12-25" becomes "Friday, Dec 25, 2026". */
export function longDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
