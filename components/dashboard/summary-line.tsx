import { TextLink } from "@/components/ui/text-link";
import type { CheckedStudent, Group } from "@/lib/checks";
import { count } from "@/lib/count";
import { daysFromToday } from "@/lib/dates";

const urgent: Group = "Needs attention";

export function SummaryLine({ students }: { students: CheckedStudent[] }) {
  const urgentCount = students.filter(({ group }) => group === urgent).length;
  const owed = students
    .flatMap(({ tasks }) => tasks)
    .filter(({ waitingOn, doneOn }) => waitingOn === "Me" && !doneOn);
  const late = owed.filter(({ dueOn }) => dueOn && daysFromToday(dueOn) < 0).length;

  return (
    <p>
      <TextLink href={{ pathname: "/", query: { group: urgent } }} scroll={false}>
        {`${count(urgentCount, "student")} ${urgentCount === 1 ? "needs" : "need"} you first`}
      </TextLink>
      . You owe {count(owed.length, "item")}, {late} late.
    </p>
  );
}
