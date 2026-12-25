import { groupColors } from "@/components/ui/group-colors";
import { StudentRow, studentColumns } from "@/components/dashboard/student-row";
import { type CheckedStudent, groups } from "@/lib/checks";

export function StudentList({ students }: { students: CheckedStudent[] }) {
  return (
    <div className="mt-3 lg:overflow-clip lg:rounded-card lg:border lg:border-line lg:bg-card lg:shadow-xs">
      {/* 68px (top-17) is the height of the search bar that stays above it. */}
      <div
        aria-hidden
        className={`${studentColumns} border-b border-line bg-card py-2.5 text-sm font-medium text-quiet max-lg:hidden lg:sticky lg:top-17`}
      >
        <span>Student</span>
        <span>Where they stand</span>
        <span>Why now</span>
        <span>Next date</span>
        <span>Sessions</span>
        <span />
      </div>
      {groups.map((group) => {
        const inGroup = students.filter((student) => student.group === group);
        const { text, fill } = groupColors[group];
        return (
          inGroup.length > 0 && (
            <section key={group}>
              <h2
                className={`font-semibold max-lg:mt-5 max-lg:mb-2 max-lg:bg-transparent lg:px-6 lg:py-1.5 ${text} ${fill}`}
              >
                {group} <span className="font-normal">{inGroup.length}</span>
              </h2>
              <ul className="max-lg:space-y-2 lg:divide-y">
                {inGroup.map((student) => (
                  <StudentRow key={student.id} student={student} />
                ))}
              </ul>
            </section>
          )
        );
      })}
    </div>
  );
}
