import { DueDate } from "@/components/dashboard/due-date";
import { ItemLink } from "@/components/dashboard/item-link";
import { ItemSection } from "@/components/dashboard/item-section";
import { daysFromToday } from "@/lib/dates";
import { isLate, type Todo } from "@/lib/todos";

export function TodoList({ todos }: { todos: Todo[] }) {
  const isSoon = ({ dueOn }: Todo) => dueOn !== null && daysFromToday(dueOn) <= 7;
  const sections = [
    { title: "Late", items: todos.filter(isLate) },
    { title: "Next 7 days", items: todos.filter((todo) => isSoon(todo) && !isLate(todo)) },
    { title: "Later", items: todos.filter((todo) => !isSoon(todo)) },
  ].filter(({ items }) => items.length > 0);

  if (!sections.length) return <p>Nothing is waiting on you.</p>;

  return sections.map(({ title, items }) => (
    <ItemSection key={title} title={title} note={items.length}>
      {items.map((todo) => (
        <li key={todo.id}>
          <ItemLink href={`/students/${todo.student.id}#task-${todo.id}`}>
            <span className="block text-base font-semibold">{todo.title}</span>
            <span className="block text-quiet">
              {todo.student.name}
              {todo.note && ` · ${todo.note}`}
            </span>
            <DueDate dueOn={todo.dueOn} />
          </ItemLink>
        </li>
      ))}
    </ItemSection>
  ));
}
