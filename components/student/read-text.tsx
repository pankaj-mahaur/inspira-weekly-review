import type { ReactNode } from "react";
import { textLink } from "@/components/ui/text-link";

export const rowLink = `${textLink} inline-flex min-h-11 items-center text-sm`;

type ReadTextProps = {
  text: string;
  /** Layout of the line that opens the text. */
  className: string;
  /** What stands before "Read". */
  children: ReactNode;
};

/** A longer text that opens below its line. */
export function ReadText({ text, className, children }: ReadTextProps) {
  return (
    <details className="group/text">
      <summary className={`${className} cursor-pointer list-none`}>
        {children}
        <span className={rowLink}>
          <span className="group-open/text:hidden">Read</span>
          <span className="hidden group-open/text:inline">Close</span>
        </span>
      </summary>
      <p className="mb-3 rounded-card bg-calm p-4 wrap-anywhere whitespace-pre-line">
        {text}
      </p>
    </details>
  );
}
