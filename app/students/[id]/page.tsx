import { Suspense } from "react";
import { StudentDetails } from "@/components/student/student-details";
import { TextLink } from "@/components/ui/text-link";

type StudentPageProps = PageProps<"/students/[id]">;

export default function StudentPage({ params }: StudentPageProps) {
  return (
    <main className="mx-auto max-w-360 px-4 pt-3 pb-28 lg:px-10 lg:pb-16">
      <TextLink href="/" className="inline-flex min-h-11 items-center">
        All students
      </TextLink>
      <Suspense fallback={<p className="text-quiet">Loading student...</p>}>
        <StudentDetails params={params} />
      </Suspense>
    </main>
  );
}
