import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { ApplicationPanel } from "@/components/student/application-panel";
import { FocusLinkedItem } from "@/components/student/focus-linked-item";
import { HistoryPanel } from "@/components/student/history-panel";
import { NotesPanel } from "@/components/student/notes-panel";
import { ProfilePanel } from "@/components/student/profile-panel";
import { SchoolPanel } from "@/components/student/school-panel";
import { SessionPanel } from "@/components/student/session-panel";
import { StudentHeader } from "@/components/student/student-header";
import { TaskPanel } from "@/components/student/task-panel";
import { WhyNow } from "@/components/student/why-now";
import { checkStudents } from "@/lib/checks";
import { getStudent } from "@/lib/db/students";

type StudentDetailsProps = Pick<PageProps<"/students/[id]">, "params">;

/** The browser may keep this for a minute, so a link can load it before the click. */
export async function StudentDetails({ params }: StudentDetailsProps) {
  "use cache: private";
  cacheLife({ stale: 60 });

  const { id } = await params;
  const record = await getStudent(Number(id));
  if (!record) notFound();
  const [student] = checkStudents([record]);

  return (
    <>
      <StudentHeader student={student} />
      <div className="grid gap-5 lg:grid-cols-[1fr_24rem] lg:items-start lg:gap-6">
        <div className="space-y-5 lg:space-y-6">
          <WhyNow student={student} />
          <TaskPanel student={student} />
          {student.stage === "Writing" && <ApplicationPanel student={student} />}
          <SessionPanel studentId={student.id} sessions={student.sessions} />
          <SchoolPanel schools={student.schools} />
          <HistoryPanel student={student} />
        </div>
        <div className="space-y-5 lg:space-y-6">
          <NotesPanel studentId={student.id} notes={student.notes} />
          <ProfilePanel student={student} />
        </div>
      </div>
      <FocusLinkedItem />
    </>
  );
}
