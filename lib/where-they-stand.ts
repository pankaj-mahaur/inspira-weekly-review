import type { School, StudentRecord } from "@/lib/types";
import { activitiesReady } from "./application.ts";
import { count } from "./count.ts";
import { daysFromToday, distance, shortDate } from "./dates.ts";

export function whereTheyStand(student: StudentRecord) {
  const { stage, mcatDate, schools } = student;

  switch (stage) {
    case "Paused":
      return "Paused";
    case "MCAT prep":
      return mcatDate
        ? `MCAT ${shortDate(mcatDate)}, ${distance(mcatDate)}`
        : "No MCAT date recorded";
    case "Writing":
      return writingProgress(student);
    case "Applied":
    case "Interviews":
      return interviewProgress(schools);
    case "Decisions":
      return decisionProgress(schools);
  }
}

function writingProgress({ statement, activities }: StudentRecord) {
  const statementPart = `Personal statement ${statement?.status.toLowerCase() ?? "not recorded"}`;
  const activitiesPart = activities.length
    ? activitiesReady(activities)
    : "no activities recorded";
  return `${statementPart}, ${activitiesPart}`;
}

function interviewProgress(schools: School[]) {
  const dates = schools.flatMap(({ interviewOn }) => interviewOn ?? []);
  if (!dates.length) {
    return `${count(schools.length, "school")}, no interviews recorded`;
  }
  const ahead = dates.filter((date) => daysFromToday(date) >= 0).length;
  const progress = ahead ? `${ahead} ahead` : "all done";
  return `${count(schools.length, "school")}, ${count(dates.length, "interview")} (${progress})`;
}

function decisionProgress(schools: School[]) {
  const accepted = schools.filter(({ status }) => status === "Accepted").length;
  const waitlisted = schools.filter(({ status }) => status === "Waitlisted").length;
  const parts = [
    accepted && `${accepted} accepted`,
    waitlisted && `${waitlisted} waitlisted`,
  ];
  return parts.filter(Boolean).join(", ") || "Waiting on schools";
}
