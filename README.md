# Weekly Review

A counselor guides 30 to 40 medical school applicants and has about 20 minutes a week to review them all. This app shows who needs help first, why, and what to do next.

**Try it: https://inspira.pankaj-mahaur.com** (no login, works on a phone too)

All 36 students are fictional, and their dates move along every week. Changes are saved, and everyone who opens the link sees them.

## How a review works

1. **See who is first.** The most urgent student is on top, with the reason and the next step.
2. **Open the student.** A click on a reason goes straight to the task, session or school behind it.
3. **Act.** Write an email, tick off a task, log a session or add a note. For students who are writing, read the essay and email your feedback. The history shows what already happened.
4. **Go on.** "Reviewed, next student" opens the next one.
5. **Finish.** A summary shows what you owe, who has no session booked and who to remind.

A short tour explains the screen on the first visit. New to the app? The [welcome page](https://inspira.pankaj-mahaur.com/welcome) shows the idea in one minute.

## The AI helper

The round button at the bottom right answers questions like "Who should I start with?" or "What should I talk about with this student?"

- It answers only from the records in the app and links each name to the student.
- It is told to follow the order of the app. The student list itself never depends on AI.
- It cannot change anything.
- It remembers the conversation until the page is reloaded.

## Why it is built this way

- **Reasons, not scores.** Seven simple date checks decide who is urgent, for example "Personal statement draft 9 days late". Anyone can see why a student is on top.
- **Few flags.** Only about 14 of the 36 students are flagged. If most were, nobody would look at the flags.
- **Everything is linked.** Every count, name, task and session leads to the right place.
- **Messy data stays visible.** If a student and the official record disagree on a score, the app shows both. Missing details say "Not recorded".
- **The counselor sends the emails.** The app writes and keeps them. They open in the counselor's own email program.

Left out on purpose: login, charts, scores, a board view, calendar sync and adding a student.

## Run it

You need Node 24 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The database fills itself with the sample students on the first visit.

The AI helper needs an [OpenRouter](https://openrouter.ai) key in a file called `.env.local`. Everything else works without it.

```bash
OPENROUTER_API_KEY=your-key
```

Run the tests with `npm test`.

## How it is built

Next.js, TypeScript, Tailwind CSS and SQLite. The AI helper uses DeepSeek through OpenRouter, with free models as backup.

| Folder | What is in it |
|---|---|
| `app/` | The pages, and the route the AI helper asks |
| `components/` | What you see on the screen |
| `actions/` | Everything that saves a change |
| `lib/` | The rules, such as the seven checks, with their tests |
| `lib/db/` | The database and the sample students |

With real students, the app would first need a login and an AI provider that does not keep the data.

## Read more

- [Brief](docs/brief.md): the problem
- [Research](docs/research.md): how counselors work, with sources
- [Options](docs/options.md): the three plans compared
- [Screens](docs/screens.md): every panel and check
- [Data](docs/data.md): the tables and sample students
- [Plan](docs/plan.md): steps and decisions
