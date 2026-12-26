import { Suspense } from "react";
import { FirstStudents } from "@/components/welcome/first-students";
import { StartLink } from "@/components/welcome/start-link";

export function Hero() {
  return (
    <div className="mx-auto grid max-w-290 gap-10 px-4 pt-6 pb-14 lg:grid-cols-2 lg:items-center lg:gap-18 lg:px-10 lg:pt-14 lg:pb-24">
      <div>
        <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          36 students.
          <br />
          20 minutes.
        </h1>
        <p className="mt-5 mb-7 max-w-120 text-xl text-pretty text-quiet">
          Weekly Review shows admissions counselors who needs them first, why, and what to do next.
        </p>
        <StartLink />
        <p className="mt-3 text-sm text-quiet">No login. All students are fictional.</p>
      </div>
      <section className="rounded-card border border-line bg-card p-4 shadow-lg lg:p-6">
        <h2 className="font-serif text-lg font-semibold">First this week</h2>
        <p className="mb-3 text-sm text-quiet">Live from the app</p>
        <Suspense fallback={<p className="h-96 text-quiet">Loading students...</p>}>
          <FirstStudents />
        </Suspense>
      </section>
    </div>
  );
}
