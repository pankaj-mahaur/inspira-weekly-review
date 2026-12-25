// Node runs the tests without a build step, so this import needs the real file name.
import { addDays, daysFromToday, shortDate, TODAY } from "./dates.ts";
import type { StudentRecord } from "@/lib/types";

export type Reason = {
  group: "Needs attention" | "Check soon";
  text: string;
  /** The date behind the reason. Reasons and students are sorted by it. */
  date: string | null;
  /** The place on the student page that the reason opens, such as "task-12". */
  anchor: string;
};

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

const inDays = (days: number) =>
  days === 0 ? "today" : `in ${count(days, "day")}`;

function checkTasks({ tasks }: StudentRecord): Reason[] {
  return tasks.flatMap((task): Reason[] => {
    if (task.doneOn || !task.dueOn) return [];

    const days = daysFromToday(task.dueOn);
    const late = count(-days, "day");
    const due = shortDate(task.dueOn);
    const source = { date: task.dueOn, anchor: `task-${task.id}` };

    if (task.kind === "Deadline") {
      if (days > 14) return [];
      const text =
        days < 0
          ? `${task.title}: deadline passed ${late} ago (${due})`
          : `${task.title} due ${inDays(days)} (${due})`;
      return [{ group: "Needs attention", text, ...source }];
    }

    if (days >= 0) return [];

    if (task.waitingOn === "Me") {
      const text = `You owe: ${task.title}, ${late} late`;
      return [{ group: "Needs attention", text, ...source }];
    }

    const group = days <= -7 ? "Needs attention" : "Check soon";
    return [{ group, text: `${task.title} ${late} late (due ${due})`, ...source }];
  });
}

function checkMockInterview({ schools, sessions }: StudentRecord): Reason[] {
  const hasMock = sessions.some(
    (session) => session.type === "Mock interview" && session.status !== "Missed",
  );
  if (hasMock) return [];

  return schools.flatMap((school): Reason[] => {
    if (!school.interviewOn) return [];
    const days = daysFromToday(school.interviewOn);
    if (days < 0 || days > 14) return [];
    return [
      {
        group: "Needs attention",
        text: `Interview at ${school.name} ${inDays(days)}, no mock interview`,
        date: school.interviewOn,
        anchor: `school-${school.id}`,
      },
    ];
  });
}

function checkLastSession({ stage, sessions }: StudentRecord): Reason[] {
  const hasNext = sessions.some(
    (session) =>
      session.status === "Booked" && daysFromToday(session.startsAt) >= 0,
  );
  if (stage === "Decisions" || hasNext) return [];

  const last = sessions
    .filter((session) => session.status !== "Booked")
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    .at(-1);
  if (!last) {
    const text = "No sessions yet, nothing booked";
    return [{ group: "Check soon", text, date: null, anchor: "sessions" }];
  }

  const source = { date: last.startsAt, anchor: `session-${last.id}` };
  if (last.status === "Missed") {
    const text = `Missed the ${shortDate(last.startsAt)} session, nothing booked`;
    return [{ group: "Needs attention", text, ...source }];
  }

  const daysAgo = -daysFromToday(last.startsAt);
  if (daysAgo < 21) return [];
  const text = `Last met ${count(daysAgo, "day")} ago, nothing booked`;
  return [{ group: "Check soon", text, ...source }];
}

function checkInvitations({ stage, startYear, schools }: StudentRecord): Reason[] {
  const hasInterview = schools.some(
    (school) => school.status === "Interview" || school.interviewOn,
  );
  const tooEarly = TODAY < `${startYear - 1}-11-01`;
  if (stage !== "Applied" || !schools.length || hasInterview || tooEarly) return [];

  const text = `No interviews recorded from ${count(schools.length, "school")}`;
  return [{ group: "Check soon", text, date: null, anchor: "schools" }];
}

function checkMcat({ stage, mcatDate }: StudentRecord): Reason[] {
  if (stage !== "MCAT prep") return [];
  if (!mcatDate) {
    const text = "No MCAT date recorded";
    return [{ group: "Check soon", text, date: null, anchor: "profile" }];
  }

  const days = daysFromToday(mcatDate);
  if (days < 0 || days > 28) return [];
  // The MCAT can be moved until 10 days before the test.
  const lastDay = shortDate(addDays(mcatDate, -10));
  const text = `MCAT ${inDays(days)}. Last day to change it: ${lastDay}`;
  return [{ group: "Check soon", text, date: mcatDate, anchor: "profile" }];
}

/** "Needs attention" first, then the earliest date. No date goes last. */
function byUrgency(a: Reason, b: Reason) {
  if (a.group !== b.group) return a.group === "Needs attention" ? -1 : 1;
  return (a.date ?? "9999").localeCompare(b.date ?? "9999");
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

export function checkStudents(students: StudentRecord[]) {
  return students
    .map((student) => ({ ...student, reasons: findReasons(student) }))
    .sort((a, b) => {
      if (!a.reasons.length || !b.reasons.length) {
        return b.reasons.length - a.reasons.length;
      }
      return byUrgency(a.reasons[0], b.reasons[0]);
    });
}
