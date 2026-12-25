import Link from "next/link";
import { ComingUpList } from "@/components/dashboard/coming-up-list";
import { GroupCounts } from "@/components/dashboard/group-counts";
import { ResultLine } from "@/components/dashboard/result-line";
import { ReviewSummary } from "@/components/dashboard/review-summary";
import { SidePanel } from "@/components/dashboard/side-panel";
import { StageFilter } from "@/components/dashboard/stage-filter";
import { StudentList } from "@/components/dashboard/student-list";
import { StudentSearch } from "@/components/dashboard/student-search";
import { SummaryLine } from "@/components/dashboard/summary-line";
import { TodoList } from "@/components/dashboard/todo-list";
import { ViewButtons } from "@/components/dashboard/view-buttons";
import { ViewTabs } from "@/components/dashboard/view-tabs";
import { mainButton } from "@/components/ui/button-styles";
import { checkStudents } from "@/lib/checks";
import { listStudents } from "@/lib/db/students";
import { nextToReview } from "@/lib/reviews";
import { findTodos } from "@/lib/todos";
import { comingUp } from "@/lib/upcoming";

type DashboardProps = Pick<PageProps<"/">, "searchParams">;

export async function Dashboard({ searchParams }: DashboardProps) {
  const { view, ...filter } = await searchParams;
  const { group = "", stage = "", q = "" } = filter;
  const query = String(q);
  const students = checkStudents(await listStudents());
  const todos = findTodos(students);
  const openTodos = todos.filter(({ doneOn }) => !doneOn);
  const next = nextToReview(students);
  const dates = comingUp(students);

  const shown = students.filter(
    (student) =>
      (!group || student.group === group) &&
      (!stage || student.stage === stage) &&
      student.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const panelTabs = [
    { label: "My to-dos", total: openTodos.length, query: { ...filter, view: "todos" } },
    { label: "Coming up", total: dates.length, query: { ...filter, view: "coming-up" } },
  ];
  const panel = (
    <>
      {view === "todos" && <TodoList todos={todos} />}
      {view === "coming-up" && <ComingUpList items={dates} />}
      {view === "summary" && <ReviewSummary students={students} todos={todos} />}
    </>
  );

  return (
    <>
      <Link
        href={
          next
            ? `/students/${next.id}`
            : { pathname: "/", query: { ...filter, view: "summary" } }
        }
        scroll={Boolean(next)}
        className={`${mainButton} absolute top-6 right-10 max-lg:hidden`}
      >
        {next ? `Next: ${next.name}` : "See your summary"}
      </Link>
      <SummaryLine students={students} todos={openTodos} filter={filter} />
      <ViewTabs
        tabs={[{ label: "Students", query: filter }, ...panelTabs]}
        selected={view}
        scroll
        className="sticky top-0 z-10 -mx-4 mt-2 mb-3 justify-around border-b border-line bg-page px-4 lg:hidden"
      />

      {view && (
        <>
          <div className="lg:hidden">{panel}</div>
          <SidePanel
            tabs={
              <ViewTabs
                tabs={panelTabs}
                selected={view}
                scroll={false}
                className="gap-6 text-lg"
              />
            }
          >
            {panel}
          </SidePanel>
        </>
      )}

      <div className={view ? "max-lg:hidden" : ""}>
        <div className="flex items-center justify-between max-lg:mb-3 lg:sticky lg:top-0 lg:z-10 lg:bg-page lg:py-3">
          <StudentSearch query={query} />
          <ViewButtons tabs={panelTabs} />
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
      </div>
    </>
  );
}
