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

/** The newest draft of the personal statement. A student has one or none. */
export type Essay = {
  studentId: number;
  draft: number;
  status: "In progress" | "Ready";
  text: string;
  feedback: string | null;
};

/** Something about the whole essay, and what to ask the student. */
type Advice = { text: string; question: string };

/** A part of the essay to look at, from start up to end in its text. */
export type Place = {
  start: number;
  end: number;
  label: string;
  reason: string;
  /** A strong moment has no question. */
  question: string | null;
};

/** What the AI says about one draft. The most important places come first. */
export type EssayReview = {
  summary: string | null;
  fixFirst: Advice | null;
  missing: Advice[];
  places: Place[];
};

/** The review is only there on the student's own page, once the AI has read this draft. */
export type ReviewedEssay = Essay & { review?: EssayReview };

export type StudentRecord = Student & {
  tasks: Task[];
  sessions: Session[];
  schools: School[];
  notes: Note[];
  emails: Email[];
  essay?: ReviewedEssay;
};
