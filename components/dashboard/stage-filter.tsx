import { FilterLink } from "@/components/dashboard/filter-link";
import { type Student, stages } from "@/lib/types";

const chip =
  "flex min-h-11 items-center justify-between gap-1.5 rounded-card border-line bg-card px-2.5 text-sm font-medium lg:rounded-full lg:border-transparent lg:bg-transparent lg:px-3.5";

type StageFilterProps = {
  students: Student[];
  selected: string;
  isShowingAll: boolean;
};

export function StageFilter({ students, selected, isShowingAll }: StageFilterProps) {
  return (
    <nav aria-label="Show one stage" className="grid grid-cols-3 gap-2 lg:flex">
      <FilterLink
        filter={{}}
        isSelected={isShowingAll}
        className={`${chip} max-lg:hidden`}
      >
        All <span>{students.length}</span>
      </FilterLink>
      {stages.map((stage) => (
        <FilterLink
          key={stage}
          filter={{ stage }}
          isSelected={stage === selected}
          className={chip}
        >
          {stage}{" "}
          <span>{students.filter((student) => student.stage === stage).length}</span>
        </FilterLink>
      ))}
    </nav>
  );
}
