import { ReviewButton } from "@/components/dashboard/review-button";
import { groupColors } from "@/components/ui/group-colors";
import { StudentLink } from "@/components/ui/student-link";
import { textLink } from "@/components/ui/text-link";
import type { CheckedStudent } from "@/lib/checks";
import { distance, shortDate } from "@/lib/dates";
import { nextDate } from "@/lib/upcoming";
import { isReviewed } from "@/lib/reviews";
import { lastSession, nextSession } from "@/lib/sessions";
import { whereTheyStand } from "@/lib/where-they-stand";

/** The column widths, shared with the headings above the list. */
export const studentColumns =
  "grid grid-cols-[1fr_auto] lg:grid-cols-[10.5rem_1.2fr_2.2fr_1fr_6rem_8rem] lg:gap-x-5 lg:px-6";

const dateLink = "underline decoration-field underline-offset-4 hover:decoration-ink";

/** A block on a phone, a table row on a wide screen. */
export function StudentRow({ student }: { student: CheckedStudent }) {
  const { name, stage, startYear, reasons, sessions } = student;
  const page = `/students/${student.id}`;
  const upcoming = nextDate(student);
  const last = lastSession(sessions);
  const next = nextSession(sessions);
  const isFlagged = reasons.length > 0;
  const reviewed = isReviewed(student);

  return (
    <li
      data-tour="student"
      className={`${studentColumns} border-line text-sm max-lg:gap-2 max-lg:rounded-card max-lg:border max-lg:p-3.5 max-lg:shadow-xs lg:items-baseline lg:py-3 lg:hover:bg-page ${reviewed ? "bg-page text-quiet [&_a]:font-normal [&_a]:text-quiet" : "max-lg:bg-card"}`}
    >
      <div>
        <StudentLink href={page} className={`${textLink} block text-base`}>
          {name}
        </StudentLink>
        <p className="text-quiet">
          {stage} · starts {startYear}
        </p>
      </div>

      <p className={`text-balance max-lg:col-span-2 ${isFlagged ? "max-lg:hidden" : ""}`}>
        {whereTheyStand(student)}
      </p>

      {isFlagged ? (
        <div className="max-lg:col-span-2">
          <ul className="space-y-1.5 lg:space-y-1">
            {reasons.map(({ group, text, anchor }) => (
              <li key={anchor} className="text-balance first:text-base">
                <StudentLink
                  href={`${page}#${anchor}`}
                  className={`block rounded-lg p-2.5 font-medium underline-offset-4 hover:underline lg:bg-transparent lg:p-0 ${groupColors[group].text} ${groupColors[group].fill}`}
                >
                  {text}
                </StudentLink>
              </li>
            ))}
          </ul>
          <p className="mt-1.5 lg:mt-1">Next step: {reasons[0].nextStep}</p>
        </div>
      ) : (
        <p className="text-quiet max-lg:hidden">Nothing flagged</p>
      )}

      {upcoming ? (
        <StudentLink href={`${page}#${upcoming.anchor}`} className="max-lg:col-span-2 max-lg:py-1">
          <span className={dateLink}>
            {shortDate(upcoming.date)}, {distance(upcoming.date)}
          </span>{" "}
          <span className="text-quiet lg:block">
            <span className="lg:hidden">· </span>
            {upcoming.text}
          </span>
        </StudentLink>
      ) : (
        <p className="text-quiet max-lg:col-span-2">No date recorded</p>
      )}

      <div className="max-lg:hidden">
        <p>
          {last ? (
            <StudentLink href={`${page}#session-${last.id}`} className={dateLink}>
              Last {shortDate(last.startsAt)}
            </StudentLink>
          ) : (
            <span className="text-quiet">None yet</span>
          )}
        </p>
        <p>
          {next ? (
            <StudentLink href={`${page}#session-${next.id}`} className={dateLink}>
              Next {shortDate(next.startsAt)}
            </StudentLink>
          ) : (
            <span className="text-quiet">None booked</span>
          )}
        </p>
      </div>

      <div className="max-lg:col-start-2 max-lg:row-start-1">
        <ReviewButton studentId={student.id} name={name} isReviewed={reviewed} />
      </div>
    </li>
  );
}
