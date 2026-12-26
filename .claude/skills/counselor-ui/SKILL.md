---
name: counselor-ui
description: Design rules for the Weekly Review app. Use before building or changing any screen, panel, table, form, colour, wording or phone layout in this project.
---

# Counselor UI

The user is an admissions counselor. They are not technical and have 20 minutes for 36 students. Every screen must answer: **who needs me first, why, and what do I do next?**

Panels, columns and checks are in `docs/screens.md`. Fields are in `docs/data.md`.

## Rules

1. **Important things first.** The home page answers the question without a click or a scroll.
2. **Every panel is linked.** A count filters the list. A name opens the student. A reason, task, session or date opens the exact item. If a panel leads nowhere or repeats another one, remove it.
3. **Say the reason, never a score.** "Personal statement 9 days late", not "Risk 82".
4. **Calm by default.** Colour is only for students who need something. Fine rows are plain text.
5. **Two levels only.** Home, then student. No popups on popups.
6. **One main button per area**, and at most two actions on a row.
7. **Nothing jumps.** A reviewed row turns paler and stays where it is.

## Look

Inspired by inspiraadvantage.com: white cards on a soft grey page, round corners, pill buttons, serif headings, lots of space. Do not copy the logo, photos or text.

| Use | Colour |
|---|---|
| Page | `#F8F9F9` |
| Card | `#FFFFFF` |
| Text | `#262626` |
| Quiet text | `#5B6361` |
| Main button, links | `#235952`, white text on the button |
| Selected filter | `#D1F0F2` with `#17494D` text |
| Needs attention | `#FDE1DC` with `#9E2420` text |
| Check soon | `#FFEBD9` with `#7A4100` text |
| Nothing flagged | quiet text, `#EFF2F1` only behind its heading |
| Input border | `#7C8583` |

These text pairs pass WCAG AA (4.5:1). Check any new pair. Light theme only.

- **Fonts:** Lora for page titles and the student's name. Figtree for everything else. Both are free on Google Fonts.
- **Sizes:** title 28px, panel heading 18px, text 16px, small text 14px. Nothing smaller.
- **Shape:** cards 10px corners and a light shadow, buttons fully round, 24px between panels.
- **Fields:** dates use `DateField`, with our own calendar that can also be skipped by typing. Dropdowns are a plain `<select>`, styled in `globals.css`.
- **No** gradients, charts, emoji or decorative icons.
- **The welcome page** may use larger headings, and the three colours of the app icon for its steps.

## Status

Always colour **and** words. Only three: **Needs attention**, **Check soon**, **Nothing flagged**. Do not write "On track", because the app only knows what was typed in.

## Words

- Use the counselor's words: student, session, task, school, interview.
- Buttons say what happens: "Mark reviewed", "Book session", "Save".
- Dates carry the distance: "Jan 15, in 21 days", "9 days late (due Dec 16)".
- Write "No interviews recorded", not "No interviews".

## Missing or messy data

- Never leave a blank. Write "Not recorded" with an **Add** link.
- Zero and unknown are different: "0" or "Not recorded".
- If two values disagree, show both and where they came from: "Student said 514. Official report 511. Check with student."
- Show free text as it was typed.
- Show how old the details are: "Details last updated Dec 3".

## Phone

- One column. Each student is a block: name, reason, next date, button.
- Buttons at least 44px high. No sideways scrolling and nothing hidden behind a swipe.

## Before calling a screen done

- [ ] Can you tell who comes first within 5 seconds?
- [ ] Does every count, name, reason and date lead somewhere?
- [ ] Does it still make sense without colour?
- [ ] Any blank cells?
- [ ] Does it work at 390px wide and with the keyboard, with a visible focus ring?
- [ ] Can anything be removed?
