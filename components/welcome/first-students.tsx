import { ReasonLink } from "@/components/ui/reason-link";
import { StudentLink } from "@/components/ui/student-link";
import { textLink } from "@/components/ui/text-link";
import { checkStudents } from "@/lib/checks";
import { listStudents } from "@/lib/db/students";
import { isReviewed } from "@/lib/reviews";

export async function FirstStudents() {
  const first = checkStudents(await listStudents())
    .filter((student) => student.reasons.length > 0 && !isReviewed(student))
    .slice(0, 3);

  if (!first.length) return <p>Every student who needs you is reviewed.</p>;

  return (
    <ol className="divide-y divide-line border-t border-line">
      {first.map(({ id, name, reasons: [reason] }) => (
        <li key={id} className="py-3 last:pb-0">
          <StudentLink href={`/students/${id}`} className={`${textLink} inline-block py-1`}>
            {name}
          </StudentLink>
          <ReasonLink studentId={id} reason={reason} className="my-1 text-balance" />
          <p className="text-sm">Next step: {reason.nextStep}</p>
        </li>
      ))}
    </ol>
  );
}
