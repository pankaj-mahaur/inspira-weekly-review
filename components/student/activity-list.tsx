import { PanelRow } from "@/components/student/panel-row";
import { rowLink } from "@/components/student/read-text";
import { WorkDetails } from "@/components/student/work-details";
import { activityLimit } from "@/lib/application";
import type { Activity } from "@/lib/types";

/** Closed at first, because a student can have 15 activities. */
export function ActivityList({ activities }: { activities: Activity[] }) {
  return (
    <details className="group/list">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-x-4 py-3">
        <div>
          <h3 className="font-semibold">Activities</h3>
          <p className="text-sm text-quiet">{progress(activities)}</p>
        </div>
        <span className={rowLink}>
          <span className="group-open/list:hidden">Show</span>
          <span className="hidden group-open/list:inline">Close</span>
        </span>
      </summary>
      <ul className="border-t border-line">
        {activities.map((activity) => (
          <PanelRow key={activity.id} id={`activity-${activity.id}`}>
            <div className="flex flex-wrap items-center gap-x-3 pr-10">
              <h4 className="text-base font-medium wrap-anywhere">{activity.title}</h4>
              {activity.isMostMeaningful === 1 && (
                <span className="rounded-full bg-selected px-2.5 py-0.5 font-medium text-selected-ink">
                  Most meaningful
                </span>
              )}
            </div>
            <WorkDetails work={activity} limit={activityLimit} />
          </PanelRow>
        ))}
      </ul>
    </details>
  );
}

function progress(activities: Activity[]) {
  if (!activities.length) return "None recorded";
  const inProgress = activities.filter(({ status }) => status === "In progress").length;
  const mostMeaningful = activities.filter((activity) => activity.isMostMeaningful).length;
  return `${activities.length} recorded · ${inProgress} in progress · ${mostMeaningful} most meaningful`;
}
