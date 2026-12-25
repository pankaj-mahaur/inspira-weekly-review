import { daysFromToday, distance, howLate, shortDate } from "@/lib/dates";

export function DueDate({ dueOn }: { dueOn: string | null }) {
  if (!dueOn) return <span className="block text-quiet">No due date</span>;

  if (daysFromToday(dueOn) >= 0) {
    return (
      <span className="block text-quiet">
        Due {shortDate(dueOn)}, {distance(dueOn)}
      </span>
    );
  }

  return (
    <span className="mt-1.5 inline-block rounded-md bg-attention px-2 py-0.5 font-medium text-attention-ink">
      {howLate(dueOn)}
    </span>
  );
}
