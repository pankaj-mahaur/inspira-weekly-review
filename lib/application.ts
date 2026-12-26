import type { Activity } from "@/lib/types";

// What AMCAS allows, the application most MD schools use.
export const statementLimit = 5300;
export const activityLimit = 700;

export function lengthText(text: string, limit: number) {
  const length = `${text.length.toLocaleString("en-US")} of ${limit.toLocaleString("en-US")} characters`;
  const over = text.length - limit;
  return over > 0 ? `${length}, cut ${over.toLocaleString("en-US")}` : length;
}

/** "2 of 6 activities ready" */
export function activitiesReady(activities: Activity[]) {
  const ready = activities.filter(({ status }) => status === "Ready").length;
  return `${ready} of ${activities.length} activities ready`;
}
