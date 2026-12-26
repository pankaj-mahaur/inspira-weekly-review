import { Suspense } from "react";
import { Dashboard } from "@/components/dashboard/dashboard";
import { ShowTourButton } from "@/components/dashboard/show-tour-button";
import { TodayDate } from "@/components/dashboard/today-date";
import { TextLink } from "@/components/ui/text-link";

export default function DashboardPage() {
  return (
    <main className="relative mx-auto max-w-360 px-4 pt-5 pb-36 lg:px-10 lg:pb-24">
      <header className="flex flex-wrap items-baseline gap-x-2 sm:gap-x-4">
        <h1 className="font-serif text-title font-semibold">Weekly Review</h1>
        <p className="text-sm text-quiet">
          <Suspense>
            <TodayDate />
          </Suspense>
        </p>
        <ShowTourButton />
        <TextLink href="/welcome" className="-my-3 inline-flex min-h-11 items-center text-sm">
          About
        </TextLink>
      </header>
      {/* As tall as the list, so Back returns to the same place while the list loads. */}
      <Suspense fallback={<p className="h-[1200vh] text-quiet">Loading students...</p>}>
        <Dashboard />
      </Suspense>
    </main>
  );
}
