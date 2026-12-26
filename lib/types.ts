// Field names match the database columns. null means "not recorded".
// Dates are "YYYY-MM-DD" and session times are "YYYY-MM-DD HH:MM".

export const stages = [
  "MCAT prep",
  "Writing",
  "Applied",
  "Interviews",
  "Decisions",
  "Paused",
] as const;

export type Stage = (typeof stages)[number];

export type Student = {
  id: number;
  name: string;
  pronouns: string;
  email: string;
  homeState: string;
  currentStatus: string;
  college: string;
  degree: string;
  graduation: string | null;
  gpaStudent: number | null;
  gpaOfficial: number | null;
  mcatDate: string | null;
  mcatStudent: number | null;
  mcatOfficial: number | null;
  mcatNote: string | null;
  clinicalHours: string | null;
  researchHours: string | null;
  volunteerHours: string | null;
  experienceNotes: string | null;
  ownWords: string | null;
  stage: Stage;
  startYear: number;
  goal: "MD" | "DO" | "MD or DO" | "MD-PhD";
  appliedBefore: "Yes" | "No" | null;
  interests: string;
  detailsUpdatedOn: string;
  /** From before the app kept emails, so only the date is known. */
  lastReminderOn: string | null;
  reviewedOn: string | null;
};

/** "Me" is the counselor. */
export const waitingOnOptions = ["Student", "Me", "Letter writer"] as const;

export type Task = {
  id: number;
  studentId: number;
  title: string;
  /** A deadline is set by someone else, such as a school, and cannot move. */
  kind: "Task" | "Deadline";
  dueOn: string | null;
  waitingOn: (typeof waitingOnOptions)[number];
  note: string | null;
  doneOn: string | null;
};

export const sessionTypes = [
  "Check-in",
  "Essay review",
  "Mock interview",
  "Planning",
] as const;

export const sessionStatuses = ["Held", "Missed", "Booked"] as const;

export type Session = {
  id: number;
  studentId: number;
  startsAt: string;
  type: (typeof sessionTypes)[number];
  status: (typeof sessionStatuses)[number];
  notes: string | null;
};

export type School = {
  id: number;
  studentId: number;
  name: string;
  status:
    | "Planned"
    | "Applied"
    | "Interview"
    | "Waitlisted"
    | "Accepted"
    | "Not accepted";
  interviewOn: string | null;
  note: string | null;
};

/** What the counselor writes down about a student. */
export type Note = {
  id: number;
  studentId: number;
  writtenOn: string;
  text: string;
};

/** An email written in the app. The counselor's own email program sends it. */
export type Email = {
  id: number;
  studentId: number;
  writtenOn: string;
  subject: string;
  text: string;
};

export type EmailDraft = Pick<Email, "subject" | "text">;

export const progressOptions = ["In progress", "Ready"] as const;

/** The newest draft of the personal statement. A student has one or none. */
export type Statement = {
  studentId: number;
  draft: number;
  status: (typeof progressOptions)[number];
  text: string | null;
  feedback: string | null;
};

/** One entry of the "Work and Activities" part of an application. */
export type Activity = {
  id: number;
  studentId: number;
  title: string;
  status: (typeof progressOptions)[number];
  isMostMeaningful: 0 | 1;
  text: string | null;
  feedback: string | null;
};

export type StudentRecord = Student & {
  tasks: Task[];
  sessions: Session[];
  schools: School[];
  notes: Note[];
  emails: Email[];
  statement?: Statement;
  activities: Activity[];
};
