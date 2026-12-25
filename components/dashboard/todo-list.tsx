import { ItemSection } from "@/components/dashboard/item-section";
import { TodoCard } from "@/components/dashboard/todo-card";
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
        <TodoCard key={todo.id} todo={todo} />
      ))}
    </ItemSection>
  ));
}
