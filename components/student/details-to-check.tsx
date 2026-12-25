import { AnchorLink } from "@/components/student/anchor-link";
import { findDetailsToCheck } from "@/lib/details-to-check";
import type { StudentRecord } from "@/lib/types";

export function DetailsToCheck({ student }: { student: StudentRecord }) {
  const details = findDetailsToCheck(student);
  if (!details.length) return null;

  return (
    <div className="rounded-card bg-soon px-4 py-3 text-sm text-soon-ink">
      <h3 className="font-semibold">Details to check</h3>
      <ul className="mt-1 space-y-1.5">
        {details.map(({ text, anchor }) => (
          <li key={text}>
            {anchor ? (
              <AnchorLink anchor={anchor} className="inline-block py-2 underline underline-offset-4">
                {text}
              </AnchorLink>
            ) : (
              text
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
