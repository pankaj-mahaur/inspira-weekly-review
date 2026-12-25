import { Suspense } from "react";
import { StudentHeader } from "@/components/student/student-header";
import { TextLink } from "@/components/ui/text-link";

export default function StudentPage({ params }: PageProps<"/students/[id]">) {
  return (
    <main className="mx-auto max-w-360 space-y-4 px-4 pt-5 pb-16 lg:px-10">
      <TextLink href="/">All students</TextLink>
      <Suspense fallback={<p className="text-quiet">Loading student...</p>}>
        <StudentHeader params={params} />
      </Suspense>
    </main>
  );
}
