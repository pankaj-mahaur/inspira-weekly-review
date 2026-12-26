import type { Session, StudentRecord } from "@/lib/types";
import { daysFromToday } from "./dates.ts";

const byStart = (a: Session, b: Session) => a.startsAt.localeCompare(b.startsAt);

/** The latest session that was held or missed. */
export function lastSession(sessions: Session[]) {
  return sessions
    .filter((session) => session.status !== "Booked")
    .sort(byStart)
    .at(-1);
}

/** The first booked session from today on. */
export function nextSession(sessions: Session[]) {
  return sessions
    .filter(
      (session) =>
        session.status === "Booked" && daysFromToday(session.startsAt) >= 0,
    )
    .sort(byStart)
    .at(0);
}

/** A mock interview that was held or booked before the date. */
export function hasMockBefore(sessions: Session[], date: string) {
  return sessions.some(
    ({ type, status, startsAt }) =>
      type === "Mock interview" && status !== "Missed" && startsAt < date,
  );
}

/** Paused students and students waiting on decisions do not need one. */
export function needsSession({ stage, sessions }: StudentRecord) {
  return stage !== "Paused" && stage !== "Decisions" && !nextSession(sessions);
}
