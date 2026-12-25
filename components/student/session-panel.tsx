import { logBookedSession, logNewSession } from "@/actions/sessions";
import { FormDisclosure } from "@/components/student/form-disclosure";
import { Panel } from "@/components/student/panel";
import { PanelRow } from "@/components/student/panel-row";
import { SessionFields } from "@/components/student/session-fields";
import {
  compareDates,
  dayDate,
  daysFromToday,
  distance,
  timeOfDay,
} from "@/lib/dates";
import { nextSession } from "@/lib/sessions";
import type { Session } from "@/lib/types";

type SessionPanelProps = { studentId: number; sessions: Session[] };

export function SessionPanel({ studentId, sessions }: SessionPanelProps) {
  const next = nextSession(sessions);
  const latestFirst = sessions.toSorted((a, b) => compareDates(b.startsAt, a.startsAt));

  return (
    <Panel
      id="sessions"
      title="Sessions"
      note={next ? `Next session ${distance(next.startsAt)}` : "Nothing booked"}
    >
      {sessions.length === 0 && <p>No sessions recorded.</p>}
      <ul>
        {latestFirst.map(({ id, startsAt, type, status, notes }) => {
          const isAhead = status === "Booked" && daysFromToday(startsAt) >= 0;
          const canLog = status === "Booked" && daysFromToday(startsAt) <= 0;
          return (
            <PanelRow
              key={id}
              id={`session-${id}`}
              columns="grid-cols-2 @lg:grid-cols-[11rem_10rem_1fr]"
            >
              <div>
                <p className="text-base font-medium">{dayDate(startsAt)}</p>
                <p className="text-quiet">
                  {timeOfDay(startsAt)}, {distance(startsAt)}
                </p>
              </div>
              <div>
                <p className="text-base">{type}</p>
                <p className={status === "Missed" ? "text-attention-ink" : "text-quiet"}>
                  {status === "Booked" && !isAhead ? "Booked. Did this happen?" : status}
                </p>
              </div>
              <p className="text-quiet @max-lg:col-span-2">
                {notes ?? (isAhead ? "Notes come after the session" : "No notes recorded")}
              </p>
              {canLog && (
                <div className="col-span-full">
                  <FormDisclosure
                    label="Log this session"
                    action={logBookedSession.bind(null, studentId, id)}
                  >
                    <SessionFields isBooked />
                  </FormDisclosure>
                </div>
              )}
            </PanelRow>
          );
        })}
      </ul>
      <FormDisclosure
        label="Log or book a session"
        action={logNewSession.bind(null, studentId)}
      >
        {/* The key empties the fields after a session is saved. */}
        <SessionFields key={sessions.length} isBooked={false} />
      </FormDisclosure>
    </Panel>
  );
}
