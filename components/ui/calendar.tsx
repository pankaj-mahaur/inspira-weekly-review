"use client";

import { type ComponentProps, useState } from "react";
import { addDays, daysOfMonth, longDate, monthName, today } from "@/lib/dates";

type CalendarProps = {
  /** The date in the field, or "" when it is empty. */
  value: string;
  min: string;
  max: string;
  /** Closes the popover that this calendar is in. */
  popoverTarget: string;
  onPick: (date: string) => void;
};

const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function Calendar({ value, min, max, popoverTarget, onPick }: CalendarProps) {
  // An empty or impossible date opens on the current month.
  const start = value < min || value > max ? today() : value;
  const [month, setMonth] = useState(start.slice(0, 7));
  const days = daysOfMonth(month);
  const dayBefore = addDays(days[0], -1);
  const dayAfter = addDays(days[0], days.length);

  return (
    <>
      <div className="flex items-center justify-between">
        <MonthButton
          aria-label="Previous month"
          disabled={dayBefore < min}
          onClick={() => setMonth(dayBefore.slice(0, 7))}
        >
          ‹
        </MonthButton>
        <p aria-live="polite" className="font-semibold">
          {monthName(month)}
        </p>
        <MonthButton
          aria-label="Next month"
          disabled={dayAfter > max}
          onClick={() => setMonth(dayAfter.slice(0, 7))}
        >
          ›
        </MonthButton>
      </div>
      <div className="grid grid-cols-7 text-center">
        {weekdays.map((weekday) => (
          <span key={weekday} aria-hidden className="py-1 text-sm text-quiet">
            {weekday}
          </span>
        ))}
        {days.map((day, index) => (
          <button
            key={day}
            type="button"
            popoverTarget={popoverTarget}
            popoverTargetAction="hide"
            aria-label={longDate(day)}
            aria-current={day === today() ? "date" : undefined}
            aria-pressed={day === value}
            disabled={day < min || day > max}
            onClick={() => onPick(day)}
            // The first day decides under which weekday the month starts.
            style={index === 0 ? { gridColumnStart: new Date(day).getUTCDay() + 1 } : undefined}
            className="h-11 w-10 cursor-pointer rounded-lg hover:bg-selected disabled:cursor-default disabled:bg-transparent disabled:text-quiet/50 aria-pressed:bg-brand aria-pressed:text-white aria-[current=date]:font-bold aria-[current=date]:underline aria-[current=date]:underline-offset-4"
          >
            {Number(day.slice(8))}
          </button>
        ))}
      </div>
    </>
  );
}

function MonthButton(props: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className="size-11 cursor-pointer rounded-lg text-2xl text-brand hover:bg-selected disabled:cursor-default disabled:bg-transparent disabled:text-quiet/50"
      {...props}
    />
  );
}
