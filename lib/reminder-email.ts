import type { CheckedStudent } from "@/lib/checks";
import type { EmailDraft, StudentRecord } from "@/lib/types";
import { emailStep } from "./checks.ts";
import { daysFromToday, distance, howLate, shortDate } from "./dates.ts";
import { needsSession } from "./sessions.ts";

/** A ready reminder. The counselor can change it before sending. */
export function reminderDraft(student: StudentRecord): EmailDraft {
  const { name, tasks } = student;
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

  return {
    subject: open.length ? "Your open tasks" : "Checking in",
    text: lines.join("\n"),
  };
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

export function lastEmailOn({ emails, lastReminderOn }: StudentRecord) {
  return emails.at(0)?.writtenOn ?? lastReminderOn;
}

export function lastEmail(student: StudentRecord) {
  const date = lastEmailOn(student);
  return date ? `Last email ${shortDate(date)}, ${distance(date)}` : "No email recorded";
}
