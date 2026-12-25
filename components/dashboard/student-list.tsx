import { listStudents } from "@/lib/db/students";

export async function StudentList() {
  const students = await listStudents();

  return (
    <ul className="divide-y divide-line rounded-[10px] border border-line bg-card">
      {students.map((student) => (
        <li key={student.id} className="flex justify-between gap-4 px-4 py-3">
          <span className="font-semibold">{student.name}</span>
          <span className="text-quiet">
            {student.stage}, starts {student.startYear}
          </span>
        </li>
      ))}
    </ul>
  );
}
