import type { CheckedStudent } from "@/lib/checks";
import type { School, Session, Task } from "@/lib/types";
import { daysFromToday, distance, longDate, shortDate, timeOfDay, today } from "../dates.ts";
import { findDetailsToCheck } from "../details-to-check.ts";
import { isReviewed } from "../reviews.ts";
import { findTodos } from "../todos.ts";
import { comingUp } from "../upcoming.ts";

/** What the chat helper knows: the lists the app already makes, then every student. */
export function caseloadText(students: CheckedStudent[]) {
  const toReview = students.filter((student) => !isReviewed(student));
  const todos = findTodos(students).filter(({ doneOn }) => !doneOn);
  const dates = comingUp(students);

  return [
    `Today is ${longDate(today())}.`,
    list(
      `NEXT TO REVIEW, most urgent first. ${toReview.length} of ${students.length} are left. The first 5:`,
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
    `ALL ${students.length} STUDENTS, in the order of the student list:`,
    ...students.map(studentText),
  ].join("\n\n");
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

function sessionText({ startsAt, type, status, notes }: Session) {
  const time = daysFromToday(startsAt) >= 0 ? ` at ${timeOfDay(startsAt)}` : "";
  return withNote(`${status} session: ${type}, ${when(startsAt)}${time}`, notes);
}

function schoolText({ name, status, interviewOn, note }: School) {
  const interview = interviewOn ? `, interview ${when(interviewOn)}` : "";
  return withNote(`School: ${name}, ${status}${interview}`, note);
}

const withNote = (text: string, note: string | null) => (note ? `${text}. Note: ${note}` : text);

const orMissing = (value: string | number | null | undefined) => value ?? "not recorded";

/** "Dec 16 (9 days ago)", so the model does not have to count days. */
const when = (date: string) => `${shortDate(date)} (${distance(date)})`;
