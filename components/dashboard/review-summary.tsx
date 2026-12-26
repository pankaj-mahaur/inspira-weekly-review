import { EmailReminder } from "@/components/dashboard/email-reminder";
import { ItemCard } from "@/components/dashboard/item-card";
import { ItemSection } from "@/components/dashboard/item-section";
import { TodoCard } from "@/components/dashboard/todo-card";
import { TextLink } from "@/components/ui/text-link";
import type { CheckedStudent } from "@/lib/checks";
import { distance, shortDate, today } from "@/lib/dates";
import { lastEmail, lastEmailOn, reasonToRemind, reminderDraft } from "@/lib/reminder-email";
import { isReviewed, nextToReview } from "@/lib/reviews";
import { lastSession, needsSession } from "@/lib/sessions";
import type { Todo } from "@/lib/todos";

type ReviewSummaryProps = { students: CheckedStudent[]; todos: Todo[] };

/** What is left to do after the weekly review. */
export function ReviewSummary({ students, todos }: ReviewSummaryProps) {
  const next = nextToReview(students);
  const openTodos = todos.filter(({ doneOn }) => !doneOn);
  const toBook = students.filter(needsSession);
  const toRemind = students.filter(reasonToRemind);
  const notReminded = toRemind.filter((student) => lastEmailOn(student) !== today());

  return (
    <>
      <h2 tabIndex={-1} className="text-lg font-semibold">
        End of review
      </h2>
      <p>
        {students.filter(isReviewed).length} of {students.length} students reviewed this
        week.{" "}
        {next && (
          <TextLink href={`/students/${next.id}`} className="inline-block">
            Next: {next.name}
          </TextLink>
        )}
      </p>

      <ItemSection title="You owe" note={openTodos.length}>
        {todos.length === 0 && <li>You owe nothing.</li>}
        {todos.map((todo) => (
          <TodoCard key={todo.id} todo={todo} />
        ))}
      </ItemSection>

      <ItemSection title="Nothing booked" note={toBook.length}>
        {toBook.length === 0 && <li>Everyone who needs a session has one.</li>}
        {toBook.map(({ id, name, sessions }) => {
          const last = lastSession(sessions);
          return (
            <ItemCard key={id} href={`/students/${id}#sessions`}>
              <span>
                <span className="block text-base font-semibold">{name}</span>
                <span className="block text-quiet">
                  {last
                    ? `${last.status === "Missed" ? "Missed" : "Last met"} ${shortDate(last.startsAt)}, ${distance(last.startsAt)}`
                    : "No sessions yet"}
                </span>
              </span>
            </ItemCard>
          );
        })}
      </ItemSection>

      <ItemSection title="To remind" note={notReminded.length}>
        {toRemind.length === 0 && <li>Nobody to remind.</li>}
        {toRemind.map((student) => (
          <ItemCard
            key={student.id}
            href={`/students/${student.id}#${reasonToRemind(student)?.anchor}`}
            after={
              <div className="shrink-0 self-center pr-3">
                <EmailReminder
                  studentId={student.id}
                  name={student.name}
                  address={student.email}
                  draft={reminderDraft(student)}
                />
              </div>
            }
          >
            <span>
              <span className="block text-base font-semibold">{student.name}</span>
              <span className="block">{reasonToRemind(student)?.text}</span>
              <span className="block text-quiet">{lastEmail(student)}</span>
            </span>
          </ItemCard>
        ))}
      </ItemSection>
    </>
  );
}
