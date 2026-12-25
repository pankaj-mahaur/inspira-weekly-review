// Small records for the tests. Each test changes only what it is about.
import type { School, Session, StudentRecord, Task } from "@/lib/types";

export const bookedSession: Session = {
  id: 1,
  studentId: 1,
  startsAt: "2026-12-29 14:00",
  type: "Check-in",
  status: "Booked",
  notes: null,
};

/** A student with nothing to flag. */
export function student(changes: Partial<StudentRecord> = {}): StudentRecord {
  return {
    id: 1,
    name: "Test Student",
    pronouns: "they/them",
    email: "test@example.com",
    homeState: "Ohio",
    currentStatus: "Senior",
    college: "Test College",
    degree: "Biology",
    graduation: null,
    gpaStudent: null,
    gpaOfficial: null,
    mcatDate: null,
    mcatStudent: null,
    mcatOfficial: null,
    mcatNote: null,
    clinicalHours: null,
    researchHours: null,
    volunteerHours: null,
    experienceNotes: null,
    ownWords: null,
    stage: "Writing",
    startYear: 2028,
    goal: "MD",
    appliedBefore: null,
    interests: "",
    detailsUpdatedOn: "2026-12-01",
    lastReminderOn: null,
    reviewedOn: null,
    tasks: [],
    sessions: [bookedSession],
    schools: [],
    ...changes,
  };
}

export function task(changes: Partial<Task>): Task {
  return {
    id: 7,
    studentId: 1,
    title: "Essay",
    kind: "Task",
    dueOn: null,
    waitingOn: "Student",
    note: null,
    doneOn: null,
    ...changes,
  };
}

export function session(changes: Partial<Session>): Session {
  return { ...bookedSession, id: 5, status: "Held", ...changes };
}

export function school(changes: Partial<School>): School {
  return {
    id: 3,
    studentId: 1,
    name: "Creighton",
    status: "Applied",
    interviewOn: null,
    note: null,
    ...changes,
  };
}
