import type { Metadata } from "next";
import { Suspense } from "react";
import { StudentDetails } from "@/components/student/student-details";
import { TextLink } from "@/components/ui/text-link";
import { getStudent } from "@/lib/db/students";

type StudentPageProps = PageProps<"/students/[id]">;

export async function generateMetadata({ params }: StudentPageProps): Promise<Metadata> {
  const { id } = await params;
  const student = await getStudent(Number(id));
  return { title: student?.name };
}

export default function StudentPage({ params }: StudentPageProps) {
  return (
    <main className="mx-auto max-w-360 px-4 pt-3 pb-36 lg:px-10 lg:pb-24">
      <TextLink href="/" className="inline-flex min-h-11 items-center">
        All students
      </TextLink>
      <Suspense fallback={<p className="text-quiet">Loading student...</p>}>
        <StudentDetails params={params} />
      </Suspense>
    </main>
  );
}
