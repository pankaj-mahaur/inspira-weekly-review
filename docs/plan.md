# Plan

One small step at a time. Simple code that is easy to explain.

## Rules for every step

- When the counselor opens the app, the most important information is already on the screen.
- Panels are linked: every count, name, task and session leads to the matching student or list.
- Counselors are not technical and have little time, so plain words and few clicks.

## Steps

Each step is made of small commits.

- [x] 1. Blank Next.js app with Tailwind
- [x] 2. Research, three plans, design skill
- [x] 3. Final design chosen from four prototypes, student data fact-checked
- [x] 4. Our fonts and colours in place of the starter ones, unused starter code removed
- [x] 5. SQLite tables and the 36 students
- [x] 6. The seven checks, with a few tests. Equally urgent students are sorted by date.
- [x] 7. Home: summary line, counts, stages, search and the student list
- [x] 8. To-dos and coming up: side panel, and tabs on a phone
- [x] 9. Student page, reviewed, tick a task, email reminder
- [x] 10. Log a session, with follow-ups that become tasks, and add a task
- [x] 11. End-of-review summary
- [x] 12. Put it online, finish the README, do one timed 20 minute review
- [x] 13. A small AI helper that answers questions about the students. It takes the place of AI that suggests tasks
- [x] 14. A welcome page that explains the app
- [x] 15. My notes, history and writing an email on the student page
- [x] 16. The essay of students who are writing: read it, give feedback, email it
- [x] 17. An AI review of the essay: what it says, what to fix first, and the places to improve highlighted in the text ([plan](essay-review-plan.md))

## Decisions

| Decision | Choice | Why |
|---|---|---|
| Stack | Next.js, TypeScript, Tailwind, SQLite | Quick to build, easy to explain |
| Design | Final: design 4, dashboard + student page, to-dos and dates in a side panel | [Comparison](options.md), then four prototypes |
| Look | Inspired by inspiraadvantage.com | Familiar to the counselors |
| Additions | Log a session, summary line, end-of-review summary | The counselor can record what happened and leaves with clear next steps |
| Emails | Written and kept in the app, sent from the counselor's own email program | Sending from our server needs an email service and a login, because anyone with the link could send |
| Notes and history | Two panels | In one list, a lasting note would sink under newer events |
| Essay | One small panel, only while the student is writing | One job in three steps. A list of activities next to it was built and taken out again, because it was too much at once |
| Welcome page | On its own address, `/welcome`. The main link opens the dashboard | Explains the app to new people, without a click before the urgent students |
| "Today" in the app | The real date in New York. The sample dates move forward by whole weeks | Works like the real thing, and the sample students never all look late |
| Filters, search and tabs | Switch in the browser, the address changes too | All students are on the page already, so nobody waits for the server. A second open tab shows new changes when the counselor comes back to it |
| Opening a student | Loaded when the counselor points at the name, kept in the browser for a minute | The page opens at once, and every save clears it |
| Tour on the first visit | Remembered in the browser, not by IP address | People in one office share an address, and we store nothing about visitors |
| AI helper | Explains the app's own order, answers only from the records, cannot change anything | The checks stay easy to trust, and a counselor can still ask in plain words |
| AI models | DeepSeek V4.1 Flash first, then three free models at the same time | DeepSeek got all 13 test questions right in about 2 seconds, for about $0.001 each. Free models are often busy, and the weaker ones gave wrong answers |
| Essay review | Two AI agents with our own code between them. One marks places, the other can only drop marks | A wrong mark does more harm than a missing one. More agents cost more time and repeat each other |
| Places in the essay | The AI returns the exact words, our code finds them | AI is often wrong about positions. Words that are not in the essay are left out |
| Who reads the essay | Only three providers that promise to keep nothing | An essay is more private than a question |
| Score for an essay | None. "Fix first" says what matters most | People who scored the same statements hardly agreed with each other |
| When the review fails | "Try again", no backup model | We found no free model that promises to keep nothing |
| Hosting | Our own server, at inspira.pankaj-mahaur.com | SQLite is a file, so saved changes need a permanent disk |
