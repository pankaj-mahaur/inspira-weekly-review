"use client";

import { useRef } from "react";
import { reviewAndOpenNext } from "@/actions/students";
import { mainButton } from "@/components/ui/button-styles";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

export function NextStudentButton({ studentId }: { studentId: number }) {
  const formRef = useRef<HTMLFormElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <form ref={formRef} action={reviewAndOpenNext.bind(null, studentId)}>
      <button
        onClick={(event) => {
          // The second click of a double click would land on the next student.
          const isSecondClick = event.detail > 1;
          // Only in this page, because Next.js keeps earlier pages hidden in the document.
          const openForm = event.currentTarget.closest("main")?.querySelector("details[open] > form");
          if (isSecondClick || openForm) event.preventDefault();
          if (openForm) dialogRef.current?.showModal();
        }}
        className={mainButton}
      >
        Reviewed, next student
      </button>
      <ConfirmDialog
        ref={dialogRef}
        question="Go on without saving?"
        explanation="A form on this page is still open."
        yes="Go on"
        no="Stay here"
        onYes={() => formRef.current?.requestSubmit()}
      />
    </form>
  );
}
