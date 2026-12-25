import type { StudentRecord } from "@/lib/types";
import { daysFromToday, shortDate } from "./dates.ts";

type Detail = {
  text: string;
  /** Set when the detail is about another panel, such as "session-12". */
  anchor?: string;
};

/** Details that disagree, are missing or are out of date, in plain words. */
export function findDetailsToCheck(student: StudentRecord) {
  const { gpaStudent, gpaOfficial, mcatStudent, mcatOfficial, mcatDate } = student;
  const details: Detail[] = [];

  if (gpaStudent && gpaOfficial && gpaStudent !== gpaOfficial) {
    details.push({
      text: `Student said GPA ${gpaStudent.toFixed(2)}. Official is ${gpaOfficial.toFixed(2)}. Check with student.`,
    });
  }
  if (mcatStudent && mcatOfficial && mcatStudent !== mcatOfficial) {
    details.push({
      text: `Student said MCAT ${mcatStudent}. Official report ${mcatOfficial}. Check with student.`,
    });
  }
  if (mcatStudent && !mcatOfficial) {
    details.push({ text: `MCAT ${mcatStudent} is from the student. No official score yet.` });
  }
  // Scores come out about 5 weeks after the test.
  if (mcatDate && daysFromToday(mcatDate) < -35 && !mcatStudent && !mcatOfficial) {
    details.push({ text: `MCAT taken ${shortDate(mcatDate)}. No score recorded.` });
  }
  if (student.mcatNote) details.push({ text: student.mcatNote });
  if (!student.appliedBefore) {
    details.push({ text: "Not known if they applied before. Ask student." });
  }

  for (const { id, status, startsAt } of student.sessions) {
    if (status === "Booked" && daysFromToday(startsAt) < 0) {
      const text = `Session on ${shortDate(startsAt)}: did this happen?`;
      details.push({ text, anchor: `session-${id}` });
    }
  }
  if (student.stage === "Applied") {
    const school = student.schools.find(({ interviewOn }) => interviewOn);
    if (school) {
      const text = `Stage says Applied, but ${school.name} shows an interview.`;
      details.push({ text, anchor: `school-${school.id}` });
    }
  }

  return details;
}
