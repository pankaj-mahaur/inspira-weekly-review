import { AnchorLink } from "@/components/student/anchor-link";
import { Panel } from "@/components/student/panel";
import { groupColors } from "@/components/ui/group-colors";
import type { CheckedStudent } from "@/lib/checks";

export function WhyNow({ student }: { student: CheckedStudent }) {
  const { stage, reasons } = student;

  return (
    <Panel id="why-now" title="Why now">
      {reasons.length > 0 ? (
        <ul className="space-y-2">
          {reasons.map(({ group, text, nextStep, anchor }) => (
            <li key={anchor}>
              <AnchorLink
                anchor={anchor}
                className={`group flex items-end justify-between gap-4 rounded-card px-4 py-3 text-sm ${groupColors[group].fill}`}
              >
                <span>
                  <span className={`block font-semibold ${groupColors[group].text}`}>
                    {group}
                  </span>
                  <span className="block text-lg/snug font-semibold text-pretty">
                    {text}
                  </span>
                  Next step: {nextStep}
                </span>
                <span className="shrink-0 font-semibold text-brand underline underline-offset-4 group-hover:no-underline">
                  See {anchor.split("-")[0]}
                </span>
              </AnchorLink>
            </li>
          ))}
        </ul>
      ) : (
        <p>
          {stage === "Paused"
            ? "This student is paused, so nothing is checked."
            : "Nothing flagged this week."}
        </p>
      )}
    </Panel>
  );
}
