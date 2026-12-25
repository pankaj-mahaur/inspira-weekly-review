import { groupColors } from "@/components/dashboard/group-colors";
import { ItemLink } from "@/components/dashboard/item-link";
import { ItemSection } from "@/components/dashboard/item-section";
import { dayDate, distance, timeOfDay } from "@/lib/dates";
import type { comingUp } from "@/lib/upcoming";

export function ComingUpList({ items }: { items: ReturnType<typeof comingUp> }) {
  if (!items.length) return <p>Nothing in the next 7 days.</p>;

  const days = Map.groupBy(items, ({ date }) => date.slice(0, 10));

  return [...days].map(([day, dayItems]) => (
    <ItemSection key={day} title={dayDate(day)} note={distance(day)}>
      {dayItems.map(({ student, date, kind, text, anchor }) => {
        const otherReason = student.reasons.find((reason) => reason.anchor !== anchor);
        return (
          <li key={`${student.id}-${anchor}`}>
            <ItemLink
              href={`/students/${student.id}#${anchor}`}
              className="grid grid-cols-[4.5rem_1fr] items-baseline"
            >
              <span className="font-semibold text-brand">
                {kind === "Session" ? timeOfDay(date) : kind}
              </span>
              <span>
                <span className="block text-base font-semibold">{student.name}</span>
                <span className="block text-quiet">{text}</span>
                {otherReason && (
                  <span
                    className={`mt-1.5 inline-block rounded-md px-2 py-0.5 font-medium text-pretty ${groupColors[otherReason.group].text} ${groupColors[otherReason.group].fill}`}
                  >
                    {otherReason.text}
                  </span>
                )}
              </span>
            </ItemLink>
          </li>
        );
      })}
    </ItemSection>
  ));
}
