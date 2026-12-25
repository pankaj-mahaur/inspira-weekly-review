"use client";

import { reviewAndOpenNext } from "@/actions/students";
import { mainButton } from "@/components/ui/button-styles";

export function NextStudentButton({ studentId }: { studentId: number }) {
  return (
    <form action={reviewAndOpenNext.bind(null, studentId)}>
      <button
        onClick={(event) => {
          // The second click of a double click would land on the next student.
          if (event.detail > 1) event.preventDefault();
        }}
        className={mainButton}
      >
        Reviewed, next student
      </button>
    </form>
  );
}
