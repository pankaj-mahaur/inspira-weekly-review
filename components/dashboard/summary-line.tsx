import { SwitchLink } from "@/components/dashboard/switch-link";
import { textLink } from "@/components/ui/text-link";
import type { CheckedStudent, Group } from "@/lib/checks";
import { count } from "@/lib/count";
import { isReviewed } from "@/lib/reviews";
import { isLate, type Todo } from "@/lib/todos";

const urgent: Group = "Needs attention";

type SummaryLineProps = { students: CheckedStudent[]; todos: Todo[] };

export function SummaryLine({ students, todos }: SummaryLineProps) {
  const urgentCount = students.filter(({ group }) => group === urgent).length;

  return (
    <p>
      <SwitchLink filter={{ group: urgent }} className={textLink}>
        {`${count(urgentCount, "student")} ${urgentCount === 1 ? "needs" : "need"} you first`}
      </SwitchLink>
      .{" "}
      <SwitchLink view="todos" className={textLink}>
        You owe {count(todos.length, "item")}
      </SwitchLink>
      , {todos.filter(isLate).length} late.{" "}
      <SwitchLink view="summary" className={textLink}>
        {students.filter(isReviewed).length} of {students.length} reviewed
      </SwitchLink>{" "}
      this week.
    </p>
  );
}
