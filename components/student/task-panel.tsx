import { addTask } from "@/actions/tasks";
import { FormDisclosure } from "@/components/student/form-disclosure";
import { Panel } from "@/components/student/panel";
import { PanelRow } from "@/components/student/panel-row";
import { TaskFields } from "@/components/student/task-fields";
import { DueDate } from "@/components/ui/due-date";
import { TaskCheckbox } from "@/components/ui/task-checkbox";
import type { CheckedStudent } from "@/lib/checks";
import { distance, shortDate } from "@/lib/dates";

export function TaskPanel({ student }: { student: CheckedStudent }) {
  const { tasks, lastReminderOn } = student;
  const note = lastReminderOn
    ? `Last reminder ${shortDate(lastReminderOn)}, ${distance(lastReminderOn)}`
    : "No reminder recorded";

  return (
    <Panel id="tasks" title="Tasks" note={note}>
      {tasks.length === 0 && <p>No tasks recorded.</p>}
      <ul>
        {tasks.map((task) => (
          <PanelRow
            key={task.id}
            id={`task-${task.id}`}
            columns="grid-cols-[1.75rem_1fr] @lg:grid-cols-[1.75rem_1fr_12rem_10.5rem]"
          >
            <div className="row-span-3 -m-2.5 self-start @lg:row-span-1">
              <TaskCheckbox id={task.id} title={task.title} isDone={task.doneOn !== null} />
            </div>
            <div>
              <p
                className={`text-base ${task.doneOn ? "text-quiet line-through" : "font-medium"}`}
              >
                {task.title}
              </p>
              <p className="text-quiet">{task.note}</p>
            </div>
            <div>
              <DueDate task={task} student={student} />
            </div>
            <p className="text-quiet">
              {!task.doneOn &&
                `Waiting on ${task.waitingOn === "Me" ? "you" : task.waitingOn.toLowerCase()}`}
            </p>
          </PanelRow>
        ))}
      </ul>
      <FormDisclosure label="Add a task" action={addTask.bind(null, student.id)}>
        <TaskFields label="Task" isRequired />
      </FormDisclosure>
    </Panel>
  );
}
