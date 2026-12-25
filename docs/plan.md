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
- [ ] 4. SQLite tables and the 36 students
- [ ] 5. The seven checks, with a few tests. Equally urgent students are sorted by date.
- [ ] 6. Home: counts, stages, search and the student list
- [ ] 7. To-dos and coming up: side panel, and tabs on a phone
- [ ] 8. Student page, reviewed, tick a task, email reminder
- [ ] 9. **Log a session**, with follow-ups that become tasks, and add a task (proposed)
- [ ] 10. **Summary line** on top of the dashboard and an **end-of-review summary** (proposed)
- [ ] 11. Put it online, finish the README, do one timed 20 minute review
- [ ] 12. Optional, only if there is time: AI suggests tasks from a session note, the counselor approves each one (proposed)

## Decisions

| Decision | Choice | Why |
|---|---|---|
| Stack | Next.js, TypeScript, Tailwind, SQLite | Quick to build, easy to explain |
| Design | Final: design 4, dashboard + student page, to-dos and dates in a side panel | [Comparison](options.md), then four prototypes |
| Look | Inspired by inspiraadvantage.com | Familiar to the counselors |
| "Today" in the app | Proposed: always Dec 25, 2026, shown in the header | Otherwise every sample task looks late in a few weeks |
| Hosting | Open | SQLite is a file, so saved changes need a host with a permanent disk |
