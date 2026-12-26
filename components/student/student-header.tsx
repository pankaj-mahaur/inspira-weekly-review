import { NextStudentButton } from "@/components/student/next-student-button";
import { WriteEmail } from "@/components/student/write-email";
import { groupColors } from "@/components/ui/group-colors";
import type { CheckedStudent } from "@/lib/checks";
import { reminderDraft } from "@/lib/reminder-email";
import { isReviewed } from "@/lib/reviews";

export function StudentHeader({ student }: { student: CheckedStudent }) {
  const { id, name, email, pronouns, stage, goal, startYear, group } = student;

  return (
    <header className="py-3 lg:sticky lg:-mx-2 lg:px-2 lg:top-0 lg:z-10 lg:flex lg:items-center lg:justify-between lg:bg-page">
      <div>
        <div className="flex flex-wrap items-center gap-x-3">
          <h1 className="font-serif text-title font-semibold">{name}</h1>
          <span
            className={`rounded-full px-2.5 py-0.5 text-sm font-semibold ${groupColors[group].text} ${groupColors[group].fill}`}
          >
            {group}
          </span>
        </div>
        <p className="text-quiet">
          {pronouns} · {stage} · {goal}, starts {startYear}
          {isReviewed(student) && " · Reviewed this week"}
        </p>
      </div>
      <div className="flex gap-2 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-10 max-lg:justify-center max-lg:border-t max-lg:border-line max-lg:bg-card max-lg:p-2 lg:gap-3">
        <WriteEmail
          studentId={id}
          name={name}
          address={email}
          draft={reminderDraft(student)}
        />
        <NextStudentButton studentId={id} />
      </div>
    </header>
  );
}
