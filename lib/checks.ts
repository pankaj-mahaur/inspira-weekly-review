import type { StudentRecord } from "@/lib/types";
// Node runs the tests without a build step, so these imports need the real file name.
import { count } from "./count.ts";
import {
  addDays,
  compareDates,
  daysFromToday,
  distance,
  howLate,
  shortDate,
  today,
} from "./dates.ts";
import { lastSession, needsSession } from "./sessions.ts";

export const groups = ["Needs attention", "Check soon", "Nothing flagged"] as const;

export const emailStep = "email a reminder";

export type Group = (typeof groups)[number];

export type Reason = {
  group: "Needs attention" | "Check soon";
  text: string;
  nextStep: string;
  /** The date behind the reason. Reasons and students are sorted by it. */
  date: string | null;
  /** The place on the student page that the reason opens, such as "task-12". */
  anchor: string;
};

export type CheckedStudent = StudentRecord & { reasons: Reason[]; group: Group };

function checkTasks({ tasks }: StudentRecord): Reason[] {
  return tasks.flatMap((task): Reason[] => {
    if (task.doneOn || !task.dueOn) return [];

    const days = daysFromToday(task.dueOn);
    const due = shortDate(task.dueOn);
    const source = {
      nextStep:
        task.waitingOn === "Me" ? "send it, then tick it off" : emailStep,
      date: task.dueOn,
      anchor: `task-${task.id}`,
    };

    if (task.kind === "Deadline") {
      if (days > 14) return [];
      const text =
        days < 0
          ? `${task.title}: deadline passed ${distance(task.dueOn)} (${due})`
          : `${task.title} due ${distance(task.dueOn)} (${due})`;
      return [{ group: "Needs attention", text, ...source }];
    }

    if (days >= 0) return [];

    if (task.waitingOn === "Me") {
      const text = `You owe: ${task.title}, ${count(-days, "day")} late`;
      return [{ group: "Needs attention", text, ...source }];
    }

    const group = days <= -7 ? "Needs attention" : "Check soon";
    return [{ group, text: `${task.title} ${howLate(task.dueOn)}`, ...source }];
  });
}

function checkMockInterview({ schools, sessions }: StudentRecord): Reason[] {
  const mocks = sessions.filter(
    (session) => session.type === "Mock interview" && session.status !== "Missed",
  );

  return schools.flatMap(({ id, name, interviewOn }): Reason[] => {
    if (!interviewOn) return [];
    const days = daysFromToday(interviewOn);
    const hasMock = mocks.some(({ startsAt }) => startsAt < interviewOn);
    if (days < 0 || days > 14 || hasMock) return [];
    return [
      {
        group: "Needs attention",
        text: `Interview at ${name} ${distance(interviewOn)}, no mock interview`,
        nextStep: "book a mock interview",
        date: interviewOn,
        anchor: `school-${id}`,
      },
    ];
  });
}

function checkLastSession(student: StudentRecord): Reason[] {
  if (!needsSession(student)) return [];

  const nextStep = "book a session";
  const last = lastSession(student.sessions);
  if (!last) {
    const text = "No sessions yet, nothing booked";
    return [{ group: "Check soon", text, nextStep, date: null, anchor: "sessions" }];
  }

  const source = { nextStep, date: last.startsAt, anchor: `session-${last.id}` };
  if (last.status === "Missed") {
    const text = `Missed the ${shortDate(last.startsAt)} session, nothing booked`;
    return [{ group: "Needs attention", text, ...source }];
  }

  if (daysFromToday(last.startsAt) > -21) return [];
  const text = `Last met ${distance(last.startsAt)}, nothing booked`;
  return [{ group: "Check soon", text, ...source }];
}

function checkInvitations({ stage, startYear, schools }: StudentRecord): Reason[] {
  const hasInterview = schools.some(
    (school) => school.status === "Interview" || school.interviewOn,
  );
  const tooEarly = today() < `${startYear - 1}-11-01`;
  if (stage !== "Applied" || !schools.length || hasInterview || tooEarly) return [];

  const text = `No interviews recorded from ${count(schools.length, "school")}`;
  const nextStep = "ask if any school has replied";
  return [{ group: "Check soon", text, nextStep, date: null, anchor: "schools" }];
}

function checkMcat({ stage, mcatDate }: StudentRecord): Reason[] {
  if (stage !== "MCAT prep") return [];
  if (!mcatDate) {
    const text = "No MCAT date recorded";
    const nextStep = "ask which date they want";
    return [{ group: "Check soon", text, nextStep, date: null, anchor: "profile" }];
  }

  const days = daysFromToday(mcatDate);
  if (days < 0 || days > 28) return [];
  // The MCAT can be moved until 10 days before the test.
  const lastDay = shortDate(addDays(mcatDate, -10));
  const text = `MCAT ${distance(mcatDate)}. Last day to change it: ${lastDay}`;
  const nextStep = "agree to keep or move the date";
  return [{ group: "Check soon", text, nextStep, date: mcatDate, anchor: "profile" }];
}

function byUrgency(a: Reason, b: Reason) {
  if (a.group !== b.group) return a.group === "Needs attention" ? -1 : 1;
  return compareDates(a.date, b.date);
}

export function findReasons(student: StudentRecord) {
  if (student.stage === "Paused") return [];
  return [
    ...checkTasks(student),
    ...checkMockInterview(student),
    ...checkLastSession(student),
    ...checkInvitations(student),
    ...checkMcat(student),
  ].sort(byUrgency);
}

export function checkStudents(students: StudentRecord[]): CheckedStudent[] {
  return students
    .map((student) => {
      const reasons = findReasons(student);
      return { ...student, reasons, group: reasons[0]?.group ?? "Nothing flagged" };
    })
    .sort((a, b) => {
      if (!a.reasons.length || !b.reasons.length) {
        return b.reasons.length - a.reasons.length;
      }
      return byUrgency(a.reasons[0], b.reasons[0]);
    });
}
