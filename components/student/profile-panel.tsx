import { DetailsToCheck } from "@/components/student/details-to-check";
import { Panel } from "@/components/student/panel";
import { daysFromToday, distance, shortDate } from "@/lib/dates";
import type { StudentRecord } from "@/lib/types";

const orMissing = (value: string | number | null | undefined) => value ?? "not recorded";

export function ProfilePanel({ student }: { student: StudentRecord }) {
  const facts = [
    { label: "Home state", lines: [student.homeState] },
    {
      label: "Education",
      lines: [
        student.currentStatus,
        `${student.degree}, ${student.college}`,
        `Graduation: ${orMissing(student.graduation)}`,
      ],
    },
    {
      label: "GPA",
      lines: [
        `From student: ${orMissing(student.gpaStudent?.toFixed(2))}`,
        `Official: ${orMissing(student.gpaOfficial?.toFixed(2))}`,
      ],
    },
    { label: "MCAT", lines: mcatLines(student) },
    { label: "Clinical hours", lines: [student.clinicalHours] },
    { label: "Research hours", lines: [student.researchHours] },
    { label: "Volunteer hours", lines: [student.volunteerHours] },
    { label: "Experience", lines: [student.experienceNotes] },
    { label: "Goals", lines: [student.goal, student.interests] },
    { label: "Applied before", lines: [student.appliedBefore] },
    { label: "Own words", lines: [student.ownWords] },
  ];

  return (
    <Panel
      id="profile"
      title="Profile"
      note={`Last updated ${shortDate(student.detailsUpdatedOn)}`}
    >
      <DetailsToCheck student={student} />
      <dl className="divide-y divide-line">
        {facts.map(({ label, lines }) => (
          <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-x-3 py-3">
            <dt className="text-sm/6 text-quiet">{label}</dt>
            <dd>
              {lines.map((line) => (
                <p key={line} className={line ? "" : "text-quiet"}>
                  {line ?? "Not recorded"}
                </p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}

function mcatLines({ mcatDate, mcatStudent, mcatOfficial }: StudentRecord) {
  if (!mcatDate) return ["No date recorded"];

  const isAhead = daysFromToday(mcatDate) >= 0;
  const date = `${isAhead ? "Test" : "Taken"} ${shortDate(mcatDate)}, ${distance(mcatDate)}`;
  if (isAhead && !mcatStudent) return [date, "Not taken yet"];
  return [
    date,
    `From student: ${orMissing(mcatStudent)}`,
    `Official: ${orMissing(mcatOfficial)}`,
  ];
}
