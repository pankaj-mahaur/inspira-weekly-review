"use client";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <main className="space-y-4 p-6">
      <h1 className="font-serif text-title font-semibold">Something went wrong</h1>
      <p>The page could not be loaded. Nothing was changed.</p>
      <button
        onClick={retry}
        className="min-h-11 rounded-full bg-brand px-5 font-semibold text-white"
      >
        Try again
      </button>
    </main>
  );
}
