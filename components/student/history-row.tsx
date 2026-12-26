import { AnchorLink } from "@/components/student/anchor-link";
import { ReadText, rowLink } from "@/components/student/read-text";
import { distance, shortDate } from "@/lib/dates";
import type { HistoryRow as Row } from "@/lib/history";

const rowStyle =
  "grid min-h-14 grid-cols-[1fr_auto] items-center gap-x-4 py-2 @lg:grid-cols-[11rem_1fr_auto]";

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
      <ReadText text={text} className={rowStyle}>
        {dateAndTitle}
      </ReadText>
    );
  }

  return (
    <div className={rowStyle}>
      {dateAndTitle}
      {anchor && (
        <AnchorLink anchor={anchor} className={rowLink}>
          See {anchor.split("-")[0]}
          <span className="sr-only">: {title}</span>
        </AnchorLink>
      )}
    </div>
  );
}
