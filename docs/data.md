# Data

SQLite, 4 tables, 36 fictional students. "Can be empty" fields are how we show real life mess.

## students

| Column | Example | Used in |
|---|---|---|
| id | 1 | links |
| name, pronouns, email | Maya R., she/her, maya@example.com | list, header, reminder |
| home_state | TX | profile |
| current_status | "Gap year, medical scribe" | profile |
| college, degree, graduation | "UT Austin", "BS Biology", "May 2026" | profile |
| gpa_student, gpa_official | 3.82, 3.71 | profile, both shown if they differ |
| mcat_date | 2027-03-06 | list, coming up, check 7 |
| mcat_student, mcat_official | 514, 511 | profile, both shown if they differ |
| clinical_hours, research_hours, volunteer_hours | "about 200?" | profile, kept as typed |
| experience_notes | leadership, awards, jobs | profile |
| own_words | goals, values, help they want | profile |
| stage | MCAT prep, Writing, Applied, Interviews, Decisions, Paused | list, checks |
| start_year | 2028 | list, check 6 |
| goal | MD, DO, MD-PhD | header |
| applied_before | yes, no or not known | header |
| interests | specialties and regions | profile |
| details_updated_on | 2026-12-03 | profile |
| last_reminder_on | 2026-12-18 | header |
| reviewed_on | 2026-12-21 | list, reviewed count |

## tasks

`id`, `student_id`, `title`, `due_on`, `is_fixed` (an outside deadline that cannot move), `waiting_on` (Student, Me, Letter writer), `note` ("9 of 15 entries"), `done_on`

## sessions

`id`, `student_id`, `starts_at`, `type` (Check-in, Essay review, Mock interview, Planning), `status` (Booked, Held, Missed), `notes`

## schools

`id`, `student_id`, `name`, `status` (Planned, Applied, Interview, Waitlisted, Accepted, Not accepted), `interview_on`, `note`

## Messy records we will include

| Case | What the counselor sees |
|---|---|
| Two GPAs or MCAT scores differ | "Student said 514. Official report 511. Check with student." |
| MCAT taken, no score | "Taken Sep 11. No score recorded." |
| No MCAT date | "No MCAT date recorded" + Add |
| Old MCAT | "Taken Apr 2023. Some schools may not accept it." |
| Free-text hours | "about 200?" shown as typed |
| Zero is not the same as unknown | "0" or "Not recorded" |
| Applied before is unknown | "Not known. Ask student." |
| Session date passed, still booked | "Did this happen?" Held or Missed |
| Stage and schools disagree | "Stage says Applied, but 1 school shows an interview." |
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
