import { AnchorLink } from "@/components/student/anchor-link";
import { textLink } from "@/components/ui/text-link";
import { distance, shortDate } from "@/lib/dates";
import type { HistoryRow as Row } from "@/lib/history";

const rowStyle =
  "grid min-h-14 grid-cols-[1fr_auto] items-center gap-x-4 py-2 @lg:grid-cols-[11rem_1fr_auto]";
const linkStyle = `${textLink} inline-flex min-h-11 items-center text-sm`;

/** An email opens below its row. A session or task leads to its own row. */
export function HistoryRow({ row }: { row: Row }) {
  const { date, title, anchor, text } = row;

  const dateAndTitle = (
    <div className="@lg:contents">
      <p className="text-sm text-quiet">
        {shortDate(date)}, {distance(date)}
      </p>
      <p className="wrap-anywhere">{title}</p>
    </div>
  );

  if (text) {
    return (
      <details className="group">
        <summary className={`${rowStyle} cursor-pointer list-none`}>
          {dateAndTitle}
          <span className={linkStyle}>
            <span className="group-open:hidden">Read</span>
            <span className="hidden group-open:inline">Close</span>
          </span>
        </summary>
        <p className="mb-3 rounded-card bg-calm p-4 wrap-anywhere whitespace-pre-line">
          {text}
        </p>
      </details>
    );
  }

  return (
    <div className={rowStyle}>
      {dateAndTitle}
      {anchor && (
        <AnchorLink anchor={anchor} className={linkStyle}>
          See {anchor.split("-")[0]}
          <span className="sr-only">: {title}</span>
        </AnchorLink>
      )}
    </div>
  );
}
