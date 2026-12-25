"use client";

import { reviewAndOpenNext } from "@/actions/students";
import { mainButton } from "@/components/ui/button-styles";

const question = "A form is still open and not saved. Go on without saving it?";

export function NextStudentButton({ studentId }: { studentId: number }) {
  return (
    <form action={reviewAndOpenNext.bind(null, studentId)}>
      <button
        onClick={(event) => {
          // The second click of a double click would land on the next student.
          const isSecondClick = event.detail > 1;
          const hasOpenForm = document.querySelector("details[open]") !== null;
          if (isSecondClick || (hasOpenForm && !confirm(question))) {
            event.preventDefault();
          }
        }}
        className={mainButton}
      >
        Reviewed, next student
      </button>
    </form>
  );
}
