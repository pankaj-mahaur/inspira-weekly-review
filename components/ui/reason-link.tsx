import { groupColors } from "@/components/ui/group-colors";
import { StudentLink } from "@/components/ui/student-link";
import type { Reason } from "@/lib/checks";

type ReasonLinkProps = { studentId: number; reason: Reason; className?: string };

/** Why a student is flagged. It opens the exact place behind the reason. */
export function ReasonLink({ studentId, reason, className = "" }: ReasonLinkProps) {
  const { text, fill } = groupColors[reason.group];

  return (
    <StudentLink
      href={`/students/${studentId}#${reason.anchor}`}
      className={`block rounded-lg p-2.5 font-medium underline-offset-4 hover:underline ${text} ${fill} ${className}`}
    >
      {reason.text}
    </StudentLink>
  );
}
