import type { ViewTab } from "@/components/dashboard/view-tabs";
import { TextLink } from "@/components/ui/text-link";
import type { CheckedStudent, Group } from "@/lib/checks";
import { count } from "@/lib/count";
import { isReviewed } from "@/lib/reviews";
import { isLate, type Todo } from "@/lib/todos";

const urgent: Group = "Needs attention";

type SummaryLineProps = {
  students: CheckedStudent[];
  todos: Todo[];
  todosTab: ViewTab;
};

export function SummaryLine({ students, todos, todosTab }: SummaryLineProps) {
  const urgentCount = students.filter(({ group }) => group === urgent).length;

  return (
    <p>
      <TextLink href={{ pathname: "/", query: { group: urgent } }} scroll={false}>
        {`${count(urgentCount, "student")} ${urgentCount === 1 ? "needs" : "need"} you first`}
      </TextLink>
      .{" "}
      <TextLink href={{ pathname: "/", query: todosTab.query }} scroll={false}>
        You owe {count(todos.length, "item")}
      </TextLink>
      , {todos.filter(isLate).length} late. {students.filter(isReviewed).length} of{" "}
      {students.length} reviewed this week.
    </p>
  );
}
