import { ActivityList } from "@/components/student/activity-list";
import { Panel } from "@/components/student/panel";
import { PanelRow } from "@/components/student/panel-row";
import { WorkDetails } from "@/components/student/work-details";
import { statementLimit } from "@/lib/application";
import type { StudentRecord } from "@/lib/types";

export function ApplicationPanel({ student }: { student: StudentRecord }) {
  const { statement, activities } = student;

  return (
    <Panel id="application" title="Application" note="Limits from AMCAS">
      <ul>
        <PanelRow id="statement">
          <h3 className="pr-10 text-base font-semibold">Personal statement</h3>
          {statement ? (
            <WorkDetails work={statement} limit={statementLimit} />
          ) : (
            <p className="text-quiet">None recorded</p>
          )}
        </PanelRow>
        <li className="-mx-2 border-t border-line px-2">
          <ActivityList activities={activities} />
        </li>
      </ul>
    </Panel>
  );
}
