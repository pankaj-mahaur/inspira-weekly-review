import type { School, StudentRecord } from "@/lib/types";
import { count } from "./count.ts";
import { daysFromToday, distance, shortDate } from "./dates.ts";

export function whereTheyStand(student: StudentRecord) {
  const { stage, mcatDate, tasks, schools } = student;

  switch (stage) {
    case "Paused":
      return "Paused";
    case "MCAT prep":
      return mcatDate
        ? `MCAT ${shortDate(mcatDate)}, ${distance(mcatDate)}`
        : "No MCAT date recorded";
    case "Writing": {
      const open = tasks.filter((task) => !task.doneOn);
      const task = open.find(({ waitingOn }) => waitingOn === "Student") ?? open[0];
      if (!task) return "No open writing task";
      const firstSentence = task.note?.split(".")[0];
      return firstSentence ? `${task.title} · ${firstSentence}` : task.title;
    }
    case "Applied":
    case "Interviews":
      return interviewProgress(schools);
    case "Decisions":
      return decisionProgress(schools);
  }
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
