import { AnchorLink } from "@/components/student/anchor-link";
import { Panel } from "@/components/student/panel";
import { textLink } from "@/components/ui/text-link";
import { distance, shortDate } from "@/lib/dates";
import { findHistory } from "@/lib/history";
import type { StudentRecord } from "@/lib/types";

export function HistoryPanel({ student }: { student: StudentRecord }) {
  const rows = findHistory(student);

  return (
    <Panel id="history" title="History">
      {rows.length === 0 && <p>Nothing recorded yet.</p>}
      <ul className="divide-y divide-line">
        {rows.map(({ date, title, anchor }) => (
          <li
            key={anchor ?? title}
            className="grid min-h-14 grid-cols-[1fr_auto] items-center gap-x-4 py-2 @lg:grid-cols-[11rem_1fr_auto]"
          >
            <div className="@lg:contents">
              <p className="text-sm text-quiet">
                {shortDate(date)}, {distance(date)}
              </p>
              <p className="wrap-anywhere">{title}</p>
            </div>
            {anchor && (
              <AnchorLink
                anchor={anchor}
                className={`${textLink} inline-flex min-h-11 items-center text-sm`}
              >
                See {anchor.split("-")[0]}
                <span className="sr-only">: {title}</span>
              </AnchorLink>
            )}
          </li>
        ))}
      </ul>
    </Panel>
  );
}
