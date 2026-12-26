"use client";

import { type ComponentProps, useId, useRef, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { inputStyle } from "@/components/ui/field";

type DateFieldProps = ComponentProps<"input"> & { label: string; min: string; max: string };

/** The date can be typed, or picked from our own calendar. */
export function DateField({ label, ...input }: DateFieldProps) {
  const id = useId();
  const calendarId = `${id}-calendar`;
  const inputRef = useRef<HTMLInputElement>(null);
  // The date in the field when the calendar was opened. Null while it is closed.
  const [openedWith, setOpenedWith] = useState<string | null>(null);

  return (
    <div className="relative text-sm font-medium">
      <label htmlFor={id}>{label}</label>
      <input {...input} ref={inputRef} id={id} type="date" className={inputStyle} />
      <button
        type="button"
        popoverTarget={calendarId}
        aria-label={`Open the calendar for ${label.toLowerCase()}`}
        className="absolute right-0 bottom-0 grid size-11 cursor-pointer place-items-center rounded-lg text-brand"
      >
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          className="size-5 fill-none stroke-current stroke-[1.5]"
        >
          <path d="M3 5h14v12H3zM3 9h14M7 2.5V6M13 2.5V6" />
        </svg>
      </button>
      <div
        id={calendarId}
        popover="auto"
        onBeforeToggle={(event) => {
          if (event.newState === "open") setOpenedWith(inputRef.current?.value ?? "");
        }}
        onToggle={(event) => {
          if (event.newState === "closed") setOpenedWith(null);
        }}
        className="calendar rounded-card border border-line bg-card p-3 text-base font-normal text-ink shadow-lg"
      >
        {openedWith !== null && (
          <Calendar
            value={openedWith}
            min={input.min}
            max={input.max}
            popoverTarget={calendarId}
            onPick={(date) => {
              if (inputRef.current) inputRef.current.value = date;
            }}
          />
        )}
      </div>
    </div>
  );
}
