import type { NamedStudent } from "@/components/chat/use-chat";
import { StudentLink } from "@/components/ui/student-link";
import { textLink } from "@/components/ui/text-link";

type ChatAnswerProps = {
  text: string;
  students: NamedStudent[];
  onOpenStudent: () => void;
};

/** Each name in the answer opens the page of that student. */
export function ChatAnswer({ text, students, onOpenStudent }: ChatAnswerProps) {
  const names = students.map(({ name }) => name).join("|");

  return (
    <div className="space-y-1.5">
      {text.split("\n").map((line, index) => (
        <p key={index}>
          {/* The brackets keep the names between the other parts. */}
          {(names ? line.split(new RegExp(`(${names})`)) : [line]).map((part, partIndex) => {
            const student = students.find(({ name }) => name === part);
            if (!student) return part;
            return (
              <StudentLink
                key={partIndex}
                href={`/students/${student.id}`}
                onClick={onOpenStudent}
                className={textLink}
              >
                {part}
              </StudentLink>
            );
          })}
        </p>
      ))}
    </div>
  );
}
