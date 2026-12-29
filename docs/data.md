# Data

SQLite, 8 tables, 36 fictional students. Columns have the same names in the database and in the code (`lib/types.ts`). An empty value means "not recorded".

The sample students are written around Friday, Dec 25, 2026. Every Friday after that, `lib/db/move-sample-dates.ts` moves the dates of the sample forward by a week. What people did or added stays where it is. Sample texts do not name a date, because it would not match after a move.

## students

| Column | Example | Used in |
|---|---|---|
| id | 1 | links |
| name, pronouns, email | Maya Raman, she/her, maya.raman@example.com | list, header, emails |
| homeState | TX | profile |
| currentStatus | "Gap year, medical assistant" | profile |
| college, degree, graduation | "UT Austin", "BS Biology", "May 2026" | profile |
| gpaStudent, gpaOfficial | 3.82, 3.71 | profile, both shown if they differ |
| mcatDate | 2027-03-06 | list, coming up, check 7 |
| mcatStudent, mcatOfficial | 514, 511 | profile, both shown if they differ |
| mcatNote | "507 is from Apr 2023" | profile |
| clinicalHours, researchHours, volunteerHours | "about 200?" | profile, kept as typed |
| experienceNotes | leadership, awards, jobs | profile |
| ownWords | goals, values, help they want | profile |
| stage | MCAT prep, Writing, Applied, Interviews, Decisions, Paused | list, checks |
| startYear | 2028 | list, check 6 |
| goal | MD, DO, MD or DO, MD-PhD | header |
| appliedBefore | Yes, No or not known | profile |
| interests | specialties and regions | profile |
| detailsUpdatedOn | 2026-12-03 | profile |
| lastReminderOn | 2026-12-18, from before the app kept emails | tasks, history |
| reviewedOn | 2026-12-21 | list, reviewed count |

## tasks

`id`, `studentId`, `title`, `dueOn`, `kind` (Task, or Deadline when someone else sets the date and it cannot move), `waitingOn` (Student, Me, Letter writer), `note` ("Third draft"), `doneOn`

## sessions

`id`, `studentId`, `startsAt`, `type` (Check-in, Essay review, Mock interview, Planning), `status` (Booked, Held, Missed), `notes`

## schools

`id`, `studentId`, `name`, `status` (Planned, Applied, Interview, Waitlisted, Accepted, Not accepted), `interviewOn`, `note`

## notes

`id`, `studentId`, `writtenOn`, `text`. What the counselor writes down. Nine sample students have one or two.

## emails

`id`, `studentId`, `writtenOn`, `subject`, `text`. Written in the app and sent from the counselor's own email program.

History has no table. `lib/history.ts` puts it together from emails, sessions and finished tasks.

## essays

`studentId`, `draft` (its number), `status` (In progress, Ready), `text`, `feedback`. One row for each student, with the newest draft of the personal statement. No row means "not recorded". Six sample students have one.

## essayReviews

`studentId`, `draft` (the number of the draft the AI read), `result` (the review as JSON). One row for each student, saved the first time the counselor asks for a review. It shows only while the essay still has the same draft number. The sample students start without one.

## Messy records we will include

| Case | What the counselor sees |
|---|---|
| Two GPAs or MCAT scores differ | "Student said MCAT 514. Official report 511. Check with student." |
| MCAT taken, no score | "MCAT taken Sep 11. No score recorded." |
| No MCAT date | "No MCAT date recorded" |
| Old MCAT | "507 is from Apr 2023. Some schools may not accept it." |
| Free-text hours | "about 200?" shown as typed |
| Zero is not the same as unknown | "0" or "Not recorded" |
| Applied before is unknown | "Not known if they applied before. Ask student." |
| Session date passed, still booked | "Did this happen?" Held or Missed |
| Stage and schools disagree | "Stage says Applied, but UNLV shows an interview." |
| Interview only mentioned in a note | Not flagged. The latest note is always open so it can be spotted. |

## Student mix

| Stage | Students | Starts in |
|---|---|---|
| MCAT prep | 8 | 2028 |
| Writing | 9 | 2028 |
| Applied | 4 | 2027 |
| Interviews | 9 | 2027 |
| Decisions | 5 | 2027 |
| Paused | 1 | 2028 |
