import { groupColors } from "@/components/ui/group-colors";
import type { CheckedStudent } from "@/lib/checks";
import { daysFromToday, distance, howLate, shortDate } from "@/lib/dates";
import type { Task } from "@/lib/types";

/** Coloured when the date is a reason to look at the student. */
export function DueDate({ task, student }: { task: Task; student: CheckedStudent }) {
  const reason = student.reasons.find(({ anchor }) => anchor === `task-${task.id}`);
  if (!reason) return <span className="block text-quiet">{dueText(task)}</span>;

  const { text, fill } = groupColors[reason.group];
  return (
    <span className={`inline-block rounded-md px-2 py-0.5 font-medium ${text} ${fill}`}>
      {dueText(task)}
    </span>
  );
}

function dueText({ kind, dueOn, doneOn }: Task) {
  if (doneOn) return `Done ${shortDate(doneOn)}`;
  if (!dueOn) return "No due date";
  if (daysFromToday(dueOn) < 0) return howLate(dueOn);
  const label = kind === "Deadline" ? "Deadline" : "Due";
  return `${label} ${shortDate(dueOn)}, ${distance(dueOn)}`;
}
