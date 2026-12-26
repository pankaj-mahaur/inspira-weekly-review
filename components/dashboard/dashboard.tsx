import Link from "next/link";
import { ComingUpList } from "@/components/dashboard/coming-up-list";
import { CurrentView } from "@/components/dashboard/current-view";
import { GroupCounts } from "@/components/dashboard/group-counts";
import { ReviewSummary } from "@/components/dashboard/review-summary";
import { StageFilter } from "@/components/dashboard/stage-filter";
import { StudentList } from "@/components/dashboard/student-list";
import { StudentRow } from "@/components/dashboard/student-row";
import { StudentSearch } from "@/components/dashboard/student-search";
import { SummaryLine } from "@/components/dashboard/summary-line";
import { SwitchLink } from "@/components/dashboard/switch-link";
import { TodoList } from "@/components/dashboard/todo-list";
import { Tour } from "@/components/dashboard/tour";
import { ViewButtons } from "@/components/dashboard/view-buttons";
import { ViewTabs } from "@/components/dashboard/view-tabs";
import { mainButton } from "@/components/ui/button-styles";
import { checkStudents } from "@/lib/checks";
import { listStudents } from "@/lib/db/students";
import { nextToReview } from "@/lib/reviews";
import { findTodos } from "@/lib/todos";
import { comingUp } from "@/lib/upcoming";

const nextButton = `${mainButton} absolute top-6 right-10 max-lg:hidden`;

/** Sends everything at once, so filters, search and tabs switch without the server. */
export async function Dashboard() {
  const students = checkStudents(await listStudents());
  const todos = findTodos(students);
  const openTodos = todos.filter(({ doneOn }) => !doneOn);
  const next = nextToReview(students);
  const dates = comingUp(students);

  const panelTabs = [
    { label: "My to-dos", total: openTodos.length, view: "todos" },
    { label: "Coming up", total: dates.length, view: "coming-up" },
  ];

  return (
    <>
      {next ? (
        <Link
          href={`/students/${next.id}`}
          prefetch
          data-tour="next"
          className={nextButton}
        >
          Next: {next.name}
        </Link>
      ) : (
        <SwitchLink view="summary" className={nextButton}>
          See your summary
        </SwitchLink>
      )}
      <SummaryLine students={students} todos={openTodos} />
      <ViewTabs
        tabs={[{ label: "Students" }, ...panelTabs]}
        scrollToTop
        className="sticky top-0 z-10 -mx-4 mt-2 mb-3 justify-around border-b border-line bg-page px-4 lg:hidden"
      />
      <CurrentView
        panels={{
          todos: <TodoList todos={todos} />,
          "coming-up": <ComingUpList items={dates} />,
          summary: <ReviewSummary students={students} todos={todos} />,
        }}
        panelTabs={<ViewTabs tabs={panelTabs} className="gap-6 text-lg" />}
      >
        <div className="flex items-center justify-between max-lg:mb-3 lg:sticky lg:top-0 lg:z-10 lg:bg-page lg:py-3">
          <StudentSearch />
          <ViewButtons tabs={panelTabs} />
        </div>
        <div className="space-y-2 lg:space-y-3">
          <GroupCounts students={students} />
          <StageFilter students={students} />
        </div>
        <StudentList
          students={students.map((student) => ({
            id: student.id,
            name: student.name,
            group: student.group,
            stage: student.stage,
            row: <StudentRow student={student} />,
          }))}
        />
      </CurrentView>
      <Tour />
    </>
  );
}
