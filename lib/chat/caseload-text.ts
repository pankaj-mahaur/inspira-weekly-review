import type { CheckedStudent } from "@/lib/checks";
import type { Activity, School, Session, Statement, Task } from "@/lib/types";
import { activityLimit, lengthText, statementLimit } from "../application.ts";
import {
  compareDates,
  daysFromToday,
  distance,
  longDate,
  shortDate,
  timeOfDay,
  today,
} from "../dates.ts";
import { findDetailsToCheck } from "../details-to-check.ts";
import { orMissing } from "../or-missing.ts";
import { lastEmail } from "../reminder-email.ts";
import { isReviewed } from "../reviews.ts";
import { hasMockBefore } from "../sessions.ts";
import { findTodos } from "../todos.ts";
import { comingUp } from "../upcoming.ts";

/** What the chat helper knows: the lists the app already makes, then every student. */
export function caseloadText(students: CheckedStudent[]) {
  const toReview = students.filter((student) => !isReviewed(student));
  const todos = findTodos(students).filter(({ doneOn }) => !doneOn);
  const dates = comingUp(students);
  const interviews = interviewsAhead(students);

  return [
    `Today is ${longDate(today())}.`,
    list(
      `STUDENT LIST, most urgent first. ${toReview.length} of ${students.length} are not reviewed yet. The first 5 of them:`,
      toReview.slice(0, 5).map((student) => `${student.name}: ${whyNow(student)}`),
    ),
    list(
      `MY TO-DOS, what the counselor owes, ${todos.length} open:`,
      todos.map((todo) => `${todo.student.name}: ${taskText(todo)}`),
    ),
    list(
      `COMING UP in the next 7 days, ${dates.length} dates, tasks not included:`,
      dates.map(({ student, kind, text, date }) => `${student.name}: ${kind}, ${text}, ${when(date)}`),
    ),
    list(`INTERVIEWS AHEAD at medical schools, ${interviews.length} dates:`, interviews),
    `ALL ${students.length} STUDENTS, in the order of the student list:`,
    ...students.map(studentText),
  ].join("\n\n");
}

function interviewsAhead(students: CheckedStudent[]) {
  return students
    .flatMap(({ name, sessions, schools }) =>
      schools.map((school) => ({ name, sessions, school: school.name, date: school.interviewOn })),
    )
    .sort((a, b) => compareDates(a.date, b.date))
    .flatMap(({ name, sessions, school, date }) => {
      if (!date || daysFromToday(date) < 0) return [];
      const mock = hasMockBefore(sessions, date) ? "mock interview held or booked" : "no mock interview yet";
      return `${name}: ${school}, ${when(date)}, ${mock}`;
    });
}

function list(title: string, lines: string[]) {
  const numbered = lines.map((line, index) => `${index + 1}. ${line}`);
  return [title, ...(lines.length ? numbered : ["Nothing"])].join("\n");
}

function studentText(student: CheckedStudent) {
  const { tasks, sessions, schools, gpaStudent, gpaOfficial, mcatDate } = student;

  return [
    `${student.name} (${student.pronouns}), ${student.group}, ${isReviewed(student) ? "reviewed" : "not reviewed"} this week`,
    `Stage: ${student.stage}. Goal: ${student.goal}, starts ${student.startYear}. Interests: ${student.interests}`,
    `Why now: ${whyNow(student)}`,
    ...tasks.filter(({ doneOn }) => !doneOn).map((task) => `Open ${taskText(task)}`),
    ...student.notes.map((note) => `Counselor's note, ${when(note.writtenOn)}: ${note.text}`),
    ...(student.stage === "Writing" ? applicationLines(student) : []),
    lastEmail(student),
    ...sessions.map(sessionText),
    ...schools.map(schoolText),
    `Education: ${student.currentStatus}, ${student.degree}, ${student.college}. Graduation: ${orMissing(student.graduation)}. Home state: ${student.homeState}`,
    `GPA: ${orMissing(gpaStudent?.toFixed(2))} from the student, ${orMissing(gpaOfficial?.toFixed(2))} official`,
    `MCAT: date ${mcatDate ? when(mcatDate) : "not recorded"}, score ${orMissing(student.mcatStudent)} from the student, ${orMissing(student.mcatOfficial)} official`,
    `Hours: clinical ${orMissing(student.clinicalHours)}, research ${orMissing(student.researchHours)}, volunteer ${orMissing(student.volunteerHours)}`,
    `Experience: ${orMissing(student.experienceNotes)}`,
    `Applied before: ${orMissing(student.appliedBefore)}`,
    `Own words: ${orMissing(student.ownWords)}`,
    ...findDetailsToCheck(student).map(({ text }) => `To check: ${text}`),
  ].join("\n");
}

function whyNow({ reasons }: CheckedStudent) {
  if (!reasons.length) return "nothing flagged";
  return reasons.map(({ text, nextStep }) => `${text}. Next step: ${nextStep}`).join(". ");
}

function taskText({ kind, title, dueOn, waitingOn, note }: Task) {
  const due = dueOn ? `due ${when(dueOn)}` : "no due date";
  const who = waitingOn === "Me" ? "the counselor" : `the ${waitingOn.toLowerCase()}`;
  return withNote(`${kind.toLowerCase()}: ${title}, ${due}, waiting on ${who}`, note);
}

function applicationLines({ statement, activities }: CheckedStudent) {
  return [
    statement
      ? `Personal statement: draft ${statement.draft}, ${workText(statement, statementLimit)}`
      : "Personal statement: not recorded",
    `Activities: ${activities.length || "none"} recorded`,
    ...activities.map((activity) => {
      const most = activity.isMostMeaningful ? ", most meaningful" : "";
      return `Activity: ${activity.title}${most}, ${workText(activity, activityLimit)}`;
    }),
  ];
}

function workText({ status, text, feedback }: Statement | Activity, limit: number) {
  const length = text ? lengthText(text, limit) : "no text recorded";
  const said = feedback ? `. Counselor's feedback: ${feedback}` : "";
  return `${status.toLowerCase()}, ${length}${said}`;
}

function sessionText({ startsAt, type, status, notes }: Session) {
  const time = daysFromToday(startsAt) >= 0 ? ` at ${timeOfDay(startsAt)}` : "";
  return withNote(`${status} session: ${type}, ${when(startsAt)}${time}`, notes);
}

function schoolText({ name, status, interviewOn, note }: School) {
  const interview = interviewOn ? `, interview ${when(interviewOn)}` : "";
  return withNote(`School: ${name}, ${status}${interview}`, note);
}

const withNote = (text: string, note: string | null) => (note ? `${text}. Note: ${note}` : text);

/** "Dec 16 (9 days ago)", so the model does not have to count days. */
const when = (date: string) => `${shortDate(date)} (${distance(date)})`;
