import { SwitchLink } from "@/components/dashboard/switch-link";
import { textLink } from "@/components/ui/text-link";

export function ResultLine({ shown, total }: { shown: number; total: number }) {
  return (
    <p className="mt-3 text-sm">
      <span role="status">
        {shown
          ? `Showing ${shown} of ${total} students, most urgent first.`
          : "No student matches this."}
      </span>{" "}
      {shown < total && (
        <SwitchLink filter={{}} className={textLink}>
          Show all {total}
        </SwitchLink>
      )}
    </p>
  );
}
