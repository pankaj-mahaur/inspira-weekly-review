import { ItemCard } from "@/components/dashboard/item-card";
import { ItemSection } from "@/components/dashboard/item-section";
import { DueDate } from "@/components/ui/due-date";
import { TaskCheckbox } from "@/components/ui/task-checkbox";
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
    <ItemSection key={title} title={title} note={items.filter(({ doneOn }) => !doneOn).length}>
      {items.map((todo) => (
        <ItemCard
          key={todo.id}
          href={`/students/${todo.student.id}#task-${todo.id}`}
          before={
            <TaskCheckbox id={todo.id} title={todo.title} isDone={todo.doneOn !== null} />
          }
        >
          <span>
            <span
              className={`block text-base ${todo.doneOn ? "text-quiet line-through" : "font-semibold"}`}
            >
              {todo.title}
            </span>
            <span className="block text-quiet">
              {todo.student.name}
              {todo.note && ` · ${todo.note}`}
            </span>
            <DueDate task={todo} student={todo.student} />
          </span>
        </ItemCard>
      ))}
    </ItemSection>
  ));
}
