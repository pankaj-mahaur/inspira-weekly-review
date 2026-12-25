import { Suspense } from "react";
import { StudentList } from "@/components/dashboard/student-list";

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <h1 className="font-serif text-title font-semibold">Weekly Review</h1>
      <Suspense fallback={<p className="text-quiet">Loading students...</p>}>
        <StudentList />
      </Suspense>
    </main>
  );
}
