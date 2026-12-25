import { TextLink } from "@/components/ui/text-link";

export default function NotFoundPage() {
  return (
    <main className="space-y-4 p-6">
      <h1 className="font-serif text-title font-semibold">Page not found</h1>
      <p>This student or page does not exist.</p>
      <TextLink href="/">All students</TextLink>
    </main>
  );
}
