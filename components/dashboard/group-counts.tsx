import { FilterLink } from "@/components/dashboard/filter-link";
import { groupColors } from "@/components/dashboard/group-colors";
import { type CheckedStudent, type Group, groups } from "@/lib/checks";

const hints: Record<Group, string> = {
  "Needs attention": "Late, missed or due very soon",
  "Check soon": "A little late, or quiet for a while",
  "Nothing flagged": "Read these when you have time",
};

type GroupCountsProps = { students: CheckedStudent[]; selected: string };

export function GroupCounts({ students, selected }: GroupCountsProps) {
  return (
    <nav aria-label="Show one group" className="grid grid-cols-3 gap-2 lg:gap-6">
      {groups.map((group) => (
        <FilterLink
          key={group}
          filter={{ group }}
          isSelected={group === selected}
          className="rounded-card border-line bg-card px-2.5 py-2 shadow-xs lg:flex lg:items-center lg:gap-4 lg:px-5 lg:py-3"
        >
          <span className={`text-title font-semibold ${groupColors[group].text}`}>
            {students.filter((student) => student.group === group).length}
          </span>{" "}
          <span className="block text-sm font-semibold lg:text-base">
            {group}{" "}
            <span className="hidden text-sm font-normal text-quiet lg:block">
              {hints[group]}
            </span>
          </span>
        </FilterLink>
      ))}
    </nav>
  );
}
