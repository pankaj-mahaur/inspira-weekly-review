import { addActivity, deleteActivity, editActivity } from "@/actions/application";
import { ActivityFields } from "@/components/student/activity-fields";
import { DeleteButton } from "@/components/student/delete-button";
import { FormDisclosure } from "@/components/student/form-disclosure";
import { PanelRow } from "@/components/student/panel-row";
import { rowLink } from "@/components/student/read-text";
import { WorkDetails } from "@/components/student/work-details";
import { activitiesReady, activityLimit } from "@/lib/application";
import type { Activity } from "@/lib/types";

type ActivityListProps = { studentId: number; activities: Activity[] };

/** Closed at first, because a student can have 15 activities. */
export function ActivityList({ studentId, activities }: ActivityListProps) {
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
            <FormDisclosure
              label={
                <>
                  Edit<span className="sr-only">: {activity.title}</span>
                </>
              }
              action={editActivity.bind(null, activity.id)}
              deleteButton={
                <DeleteButton
                  question={`Delete the activity "${activity.title}"?`}
                  action={deleteActivity.bind(null, activity.id)}
                />
              }
            >
              <ActivityFields activity={activity} />
            </FormDisclosure>
          </PanelRow>
        ))}
      </ul>
      <FormDisclosure label="Add an activity" action={addActivity.bind(null, studentId)}>
        <ActivityFields />
      </FormDisclosure>
    </details>
  );
}

function progress(activities: Activity[]) {
  if (!activities.length) return "None recorded";
  const mostMeaningful = activities.filter((activity) => activity.isMostMeaningful).length;
  return `${activitiesReady(activities)}, ${mostMeaningful} most meaningful`;
}
