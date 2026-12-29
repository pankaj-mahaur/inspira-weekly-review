# Weekly Review

A tool for medical school admissions counselors. In 20 minutes a week it shows where each of 36 students stands and who needs attention first.

Read before working: `docs/plan.md` (steps and decisions), `docs/screens.md`, `docs/data.md`. Use the `counselor-ui` skill for any screen.

@AGENTS.md

## How we work

- Do one small step from the plan, check it, commit it, then stop.
- Write the simplest code that does the job and is easy to explain out loud.
- Build only what the plan says. No extra options, layers or "just in case" code.

## Code structure

Create a folder only when its first file is needed.

```
app/                      routes only: page, layout, loading, error, not-found
  page.tsx                the dashboard
  students/[id]/page.tsx  one student
  welcome/page.tsx        explains the app to new people
  api/chat/route.ts       answers a question to the AI helper
  api/essay-review/route.ts  has the AI review an essay
components/
  ui/                     small shared pieces, such as a button or a badge
  dashboard/              parts used only by the dashboard
  student/                parts used only by the student page
  welcome/                parts used only by the welcome page
  chat/                   the round button and the AI helper it opens
actions/                  Server Actions, one file per subject
lib/
  db/                     connection, tables, sample data, its weekly move and all SQL
  chat/                   what the AI helper knows, its rules and the models it asks
  essay-review/           the rules for reviewing an essay, the two AI agents and finding their quotes
  ask-model.ts            asks one AI model one question
  checks.ts               the seven checks, plain functions
  where-they-stand.ts     one short line about a student's progress
  upcoming.ts             a student's next date, and the next 7 days
  todos.ts                what the counselor owes
  reviews.ts              who is reviewed this week, and who is next
  details-to-check.ts     details that disagree or are missing
  reminder-email.ts       who to remind, the email drafts, and the date of the last email
  mail-link.ts            opens a draft in the counselor's own email program
  history.ts              what happened with a student, newest first
  forms.ts                reads what a form sends
  sessions.ts             the last and next session, who needs one, and mock interviews
  dashboard-address.ts    the filters in the address
  show-changes.ts         shows a save on every page
  tour-seen.ts            remembers in the browser who has seen the tour
  dates.ts, count.ts,
  or-missing.ts           small text and date helpers
  records-for-tests.ts    small records and a fixed day for the tests
  types.ts                shared types, same names as the database columns
docs/                     brief, research, screens, data, plan
```

- A page only loads data and puts components together.
- SQL lives only in `lib/db`. The checks know nothing about the database or React.
- One component per file. Split a file when it does two jobs.
- File names in kebab-case (`student-list.tsx`), components in PascalCase, functions named after what they do (`getStudent`, `markReviewed`).
- Import with `@/`. Only code that the tests run imports its neighbour as `./dates.ts`, because Node cannot read `@/`. No `index.ts` files that only re-export.

## Code quality

- **Nothing unused:** no dead code, unused files, exports, packages or styles, no commented-out code and no leftover starter code. When something is replaced, delete the old version in the same commit.
- **No repetition:** write a rule, label or colour once and reuse it. Do not build a shared helper before a second place needs it.
- **Types:** strict TypeScript, no `any`, no `@ts-ignore`.
- **Comments** only explain why, never what.
- **Packages:** use what Next.js, React and Node already offer. Ask before adding one.
- **Tests** for logic that can be wrong, such as the seven checks and dates. The test file sits next to the code.

## Next.js

- Server Components by default. Put `"use client"` only on the small part that needs clicks or typing, and pass it only the fields it uses.
- Read data in Server Components through `lib/db`. Change data with Server Actions, then call `showChanges()`. No API routes for our own pages, except `api/chat` and `api/essay-review`: Server Actions wait for each other, so a save would wait for the answer.
- Always open the database with `await getDb()`. It stops Next.js from saving query results at build time. Wrap components that read data in `<Suspense>`.
- Anyone can call a Server Action, so set dates and statuses on the server and check any text a form sends.
- Filters, search and the open student live in the URL, so Back and refresh work. On the dashboard they change with `SwitchLink`, without asking the server.
- Use `next/link`, `next/font` and `metadata`. Every route handles loading, errors and "not found".
- Semantic HTML, a label on every field, and everything works with the keyboard.

## Before every commit

- [ ] `npm run lint`, `npx tsc --noEmit` and `npm run build` pass with no new warnings
- [ ] `npm test` passes
- [ ] A screen change was tried in the browser, on desktop and at 390px wide
- [ ] The diff has nothing unused and nothing unrelated

## Commits

- One commit does one specific thing. If the message needs "and", split it.
- The message is one short, plain sentence that says what changed, such as "Add the students table".
- Commit only what the project needs: code, tests, the design skill and the docs. Drafts, prototypes, screenshots, logs, databases and keys stay out.
- Add files by name, never `git add .`.
- Never push without asking first.
