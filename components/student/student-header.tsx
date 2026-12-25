import { notFound } from "next/navigation";
import { getStudent } from "@/lib/db/students";

type StudentHeaderProps = Pick<PageProps<"/students/[id]">, "params">;

export async function StudentHeader({ params }: StudentHeaderProps) {
  const { id } = await params;
  const student = await getStudent(Number(id));
  if (!student) notFound();

  return (
    <header>
      <h1 className="font-serif text-title font-semibold">{student.name}</h1>
      <p className="text-quiet">
        {student.stage} · starts {student.startYear}
      </p>
    </header>
  );
}
