import { GroupCounts } from "@/components/dashboard/group-counts";
import { ResultLine } from "@/components/dashboard/result-line";
import { StageFilter } from "@/components/dashboard/stage-filter";
import { StudentList } from "@/components/dashboard/student-list";
import { StudentSearch } from "@/components/dashboard/student-search";
import { SummaryLine } from "@/components/dashboard/summary-line";
import { checkStudents } from "@/lib/checks";
import { listStudents } from "@/lib/db/students";

type DashboardProps = Pick<PageProps<"/">, "searchParams">;

export async function Dashboard({ searchParams }: DashboardProps) {
  const { group = "", stage = "", q = "" } = await searchParams;
  const query = String(q);
  const students = checkStudents(await listStudents());

  const shown = students.filter(
    (student) =>
      (!group || student.group === group) &&
      (!stage || student.stage === stage) &&
      student.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <SummaryLine students={students} />
      <div className="py-3 lg:sticky lg:top-0 lg:z-10 lg:bg-page">
        <StudentSearch query={query} />
      </div>
      <div className="space-y-2 lg:space-y-3">
        <GroupCounts students={students} selected={String(group)} />
        <StageFilter
          students={students}
          selected={String(stage)}
          isShowingAll={shown.length === students.length}
        />
      </div>
      <ResultLine shown={shown.length} total={students.length} />
      {shown.length > 0 && <StudentList students={shown} />}
    </>
  );
}
