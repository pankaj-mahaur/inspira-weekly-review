import { deleteStatement, saveStatement } from "@/actions/application";
import { ActivityList } from "@/components/student/activity-list";
import { DeleteButton } from "@/components/student/delete-button";
import { FormDisclosure } from "@/components/student/form-disclosure";
import { Panel } from "@/components/student/panel";
import { PanelRow } from "@/components/student/panel-row";
import { StatementFields } from "@/components/student/statement-fields";
import { WorkDetails } from "@/components/student/work-details";
import { WriteEmail } from "@/components/student/write-email";
import { statementLimit } from "@/lib/application";
import { feedbackDraft } from "@/lib/reminder-email";
import type { StudentRecord } from "@/lib/types";

export function ApplicationPanel({ student }: { student: StudentRecord }) {
  const { id, name, email, statement, activities } = student;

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
          {statement?.feedback && (
            <div className="mt-2 text-base">
              <WriteEmail
                // New feedback takes the place of an email that was started before it.
                key={`${statement.draft} ${statement.feedback}`}
                studentId={id}
                name={name}
                address={email}
                draft={feedbackDraft(name, statement)}
                label="Email this feedback"
              />
            </div>
          )}
          <FormDisclosure
            // Another key closes the form after deleting, so the old draft is gone from it.
            key={statement ? "edit" : "add"}
            label={
              statement ? (
                <>
                  Edit<span className="sr-only">: personal statement</span>
                </>
              ) : (
                "Add a draft"
              )
            }
            action={saveStatement.bind(null, id)}
            deleteButton={
              statement && (
                <DeleteButton
                  question="Delete the personal statement?"
                  action={deleteStatement.bind(null, id)}
                />
              )
            }
          >
            <StatementFields statement={statement} />
          </FormDisclosure>
        </PanelRow>
        <li className="-mx-2 border-t border-line px-2">
          <ActivityList studentId={id} activities={activities} />
        </li>
      </ul>
    </Panel>
  );
}
