# Weekly Review

A tool for medical school admissions counselors. It shows where every student stands and who needs attention first, so the weekly review fits in 20 minutes.

**Live app: https://inspira.pankaj-mahaur.com** (no login)

All 36 students are fictional. The app uses the real date, and the sample dates move along by one week every Friday, so the students never look abandoned. Changes are saved and shared by everyone who opens the link.

## One weekly review

1. **See who is first.** The list opens with the most urgent student on top. Each row says why, and what to do next.
2. **Open the student.** Click a reason to land on the exact task, session or school behind it.
3. **Act.** Email a reminder, tick off a task, or log a session. Follow-ups from a session become tasks.
4. **Move on.** "Reviewed, next student" opens the next most urgent one.
5. **Finish.** The end-of-review summary lists what you owe, who has nothing booked and who to remind.

It works on a phone too, with tabs for students, to-dos and coming up.

## Main choices

- **Reasons, not scores.** Seven plain date checks flag a student, for example "Personal statement draft 9 days late". A counselor can see at once why someone is on top. No AI decides the order.
- **Few flags.** 14 of the 36 students are flagged. If most were, the flags would be ignored.
- **Everything is linked.** Every count, name, task and session leads to the matching list or student.
- **Messy records stay visible.** When a GPA or MCAT score from the student differs from the official one, both are shown with "Check with student". Missing details say "Not recorded", and free text is kept as typed.
- **A small AI helper that only explains.** The round button answers questions such as "Who should I start with?" from the records in the app. It follows the app's order, cannot change anything and links every name to the student's page.
- **The counselor sends the email.** The app only opens a draft in their own email program.

Left out on purpose: login, charts, scores, a board view, calendar sync and adding a student.

## Run it

Needs Node 24 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. The database, `weekly-review.db`, is created and filled on the first visit. To start over, stop the app, delete that file and start it again.

The AI helper needs a key from [OpenRouter](https://openrouter.ai). Put it in a file called `.env.local`. Without a key everything else works.

```bash
OPENROUTER_API_KEY=your-key
```

The helper asks DeepSeek first, which needs a few cents of credit, and then free models. Their providers may keep what they are sent. That is fine for invented students. Real students would need a sign-in and a provider that keeps nothing.

Run the tests with `npm test`.

## How it is built

Next.js, TypeScript, Tailwind CSS and SQLite (built into Node).

| Folder | What is in it |
|---|---|
| `app/` | The two pages, the dashboard and the student page, and the route the AI helper asks |
| `components/` | The panels, grouped by page, and small shared parts |
| `actions/` | Everything that saves a change |
| `lib/` | The rules, such as the seven checks in `checks.ts`, with tests next to them |
| `lib/db/` | The tables, the sample students and all SQL |

## Docs

- [Brief](docs/brief.md): the problem and what has to be delivered
- [Research](docs/research.md): what we learned, with sources
- [Options](docs/options.md): the three plans we compared
- [Screens](docs/screens.md): panels, columns, links and checks
- [Data](docs/data.md): tables and sample students
- [Plan](docs/plan.md): steps and decisions
