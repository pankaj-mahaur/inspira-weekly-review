import type { CheckedStudent } from "@/lib/checks";
import type { Student, StudentRecord } from "@/lib/types";
import { emailStep } from "./checks.ts";
import { daysFromToday, distance, howLate, shortDate } from "./dates.ts";
import { needsSession } from "./sessions.ts";

/** A link that opens a ready draft in the counselor's own email app. */
export function reminderEmail(student: StudentRecord) {
  const { name, email, tasks } = student;
  const firstName = name.split(" ").slice(0, -1).join(" ");
  const open = tasks.filter(({ waitingOn, doneOn }) => waitingOn !== "Me" && !doneOn);

  const lines = [`Hi ${firstName},`, ""];
  if (open.length) {
    lines.push("A quick reminder of what is still open:", "");
    for (const { title, dueOn } of open) lines.push(`- ${title}${dueText(dueOn)}`);
  } else {
    lines.push("Just checking in. Nothing is due from you right now.");
  }
  if (needsSession(student)) {
    lines.push("", "We have no session booked yet. Which day suits you?");
  }
  lines.push("", "Reply to this email if anything is unclear.");

  const subject = open.length ? "Your open tasks" : "Checking in";
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`;
}

function dueText(dueOn: string | null) {
  if (!dueOn) return "";
  return daysFromToday(dueOn) < 0
    ? `, ${howLate(dueOn)}`
    : `, due ${shortDate(dueOn)}, ${distance(dueOn)}`;
}

/** The first reason that an email to the student can solve. */
export function reasonToRemind({ reasons }: CheckedStudent) {
  return reasons.find(({ nextStep }) => nextStep === emailStep);
}

export function lastReminder({ lastReminderOn }: Student) {
  return lastReminderOn
    ? `Last reminder ${shortDate(lastReminderOn)}, ${distance(lastReminderOn)}`
    : "No reminder recorded";
}
