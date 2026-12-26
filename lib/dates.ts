import { count } from "./count.ts";

const DAY = 24 * 60 * 60 * 1000;

// Swedish dates look like "2026-12-25", the same as in the database.
const newYorkDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/New_York" });

/** Today on the East Coast, where the application deadlines are counted. */
export function today() {
  return newYorkDate.format(new Date());
}

/** Negative when the date has passed. Takes a date or a session time. */
export function daysFromToday(date: string) {
  return (Date.parse(date.slice(0, 10)) - Date.parse(today())) / DAY;
}

/** "today", "in 12 days" or "3 days ago". */
export function distance(date: string) {
  const days = daysFromToday(date);
  if (days === 0) return "today";
  return days > 0 ? `in ${count(days, "day")}` : `${count(-days, "day")} ago`;
}

/** "9 days late (due Dec 16)" */
export function howLate(dueOn: string) {
  return `${count(-daysFromToday(dueOn), "day")} late (due ${shortDate(dueOn)})`;
}

export function addDays(date: string, days: number) {
  return new Date(Date.parse(date) + days * DAY).toISOString().slice(0, 10);
}

/** Every day of a month such as "2027-01". */
export function daysOfMonth(month: string) {
  return Array.from({ length: 31 }, (_, index) => addDays(`${month}-01`, index)).filter(
    (day) => day.startsWith(month),
  );
}

/** The earliest date first, and no date last. */
export function compareDates(a: string | null, b: string | null) {
  return (a ?? "9999").localeCompare(b ?? "9999");
}

function format(date: string, options: Intl.DateTimeFormatOptions) {
  return new Date(date.slice(0, 10)).toLocaleDateString("en-US", {
    ...options,
    timeZone: "UTC",
  });
}

/** "Dec 16", or "Aug 23, 2025" when it is long ago. */
export function shortDate(date: string) {
  const year = daysFromToday(date) < -300 ? "numeric" : undefined;
  return format(date, { month: "short", day: "numeric", year });
}

/** "2027-01" becomes "January 2027". */
export function monthName(month: string) {
  return format(`${month}-01`, { month: "long", year: "numeric" });
}

/** "Wednesday, Dec 16" */
export function dayDate(date: string) {
  return format(date, { weekday: "long", month: "short", day: "numeric" });
}

/** "Wednesday, Dec 16, 2026" */
export function longDate(date: string) {
  return format(date, {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** "17:30" becomes "5:30 PM". Takes a time or the start of a session. */
export function timeOfDay(startsAt: string) {
  const [hour, minute] = startsAt.slice(-5).split(":");
  return `${Number(hour) % 12 || 12}:${minute} ${Number(hour) < 12 ? "AM" : "PM"}`;
}
