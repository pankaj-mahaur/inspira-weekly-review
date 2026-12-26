// Small records for the tests. Each test changes only what it is about.
import { mock } from "node:test";
import type { Activity, Email, School, Session, StudentRecord, Task } from "@/lib/types";

// In the tests it is always Friday, Dec 25, 2026, at noon in New York.
mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-12-25T17:00Z") });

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
    notes: [],
    emails: [],
    activities: [],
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

export function email(changes: Partial<Email>): Email {
  return {
    id: 2,
    studentId: 1,
    writtenOn: "2026-12-25",
    subject: "Your open tasks",
    text: "Hi Test,",
    ...changes,
  };
}

export function activity(changes: Partial<Activity>): Activity {
  return {
    id: 4,
    studentId: 1,
    title: "Food pantry",
    status: "In progress",
    isMostMeaningful: 0,
    text: null,
    feedback: null,
    ...changes,
  };
}
