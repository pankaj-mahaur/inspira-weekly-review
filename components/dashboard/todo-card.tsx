import { ItemCard } from "@/components/dashboard/item-card";
import { DueDate } from "@/components/ui/due-date";
import { TaskCheckbox } from "@/components/ui/task-checkbox";
import type { Todo } from "@/lib/todos";

export function TodoCard({ todo }: { todo: Todo }) {
  return (
    <ItemCard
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
  );
}
