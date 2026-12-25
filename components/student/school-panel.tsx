import { Panel } from "@/components/student/panel";
import { PanelRow } from "@/components/student/panel-row";
import { count } from "@/lib/count";
import { distance, shortDate } from "@/lib/dates";
import type { School } from "@/lib/types";

export function SchoolPanel({ schools }: { schools: School[] }) {
  return (
    <Panel id="schools" title="Schools" note={schools.length ? count(schools.length, "school") : ""}>
      {schools.length === 0 && <p>No schools recorded yet.</p>}
      <ul>
        {schools.map(({ id, name, status, interviewOn, note }) => (
          <PanelRow
            key={id}
            id={`school-${id}`}
            columns="grid-cols-[1fr_auto] @lg:grid-cols-[1fr_8rem_13rem]"
          >
            <div>
              <p className="text-base font-medium">{name}</p>
              <p className="text-quiet">{note}</p>
            </div>
            <p>{status}</p>
            <p className="text-quiet @max-lg:col-span-2">
              {interviewOn
                ? `Interview ${shortDate(interviewOn)}, ${distance(interviewOn)}`
                : "No interview recorded"}
            </p>
          </PanelRow>
        ))}
      </ul>
    </Panel>
  );
}
