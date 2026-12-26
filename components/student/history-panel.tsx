import { HistoryRow } from "@/components/student/history-row";
import { Panel } from "@/components/student/panel";
import { findHistory } from "@/lib/history";
import type { StudentRecord } from "@/lib/types";

export function HistoryPanel({ student }: { student: StudentRecord }) {
  const rows = findHistory(student);

  return (
    <Panel id="history" title="History">
      {rows.length === 0 && <p>Nothing recorded yet.</p>}
      <ul className="divide-y divide-line">
        {rows.map((row) => (
          <li key={row.key}>
            <HistoryRow row={row} />
          </li>
        ))}
      </ul>
    </Panel>
  );
}
