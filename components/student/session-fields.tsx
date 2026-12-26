"use client";

import { useState } from "react";
import { FollowUps } from "@/components/student/follow-ups";
import { DateField } from "@/components/ui/date-field";
import { Field, inputStyle } from "@/components/ui/field";
import { timeOfDay, today } from "@/lib/dates";
import { type Session, sessionStatuses, sessionTypes } from "@/lib/types";

const labels: Record<Session["status"], string> = {
  Held: "It took place",
  Missed: "Student missed it",
  Booked: "Booked for later",
};

// Every quarter of an hour from 7:00 AM to 9:45 PM.
const quarters = Array.from({ length: 15 }, (_, index) =>
  String(index + 7).padStart(2, "0"),
).flatMap((hour) => [`${hour}:00`, `${hour}:15`, `${hour}:30`, `${hour}:45`]);

type SessionFieldsProps = {
  /** A booked session already has a type and a time, so only its result is asked. */
  isBooked?: boolean;
  /** The session to edit. Without it, the fields are for a new session. */
  session?: Session;
};

export function SessionFields({ isBooked, session }: SessionFieldsProps) {
  const [status, setStatus] = useState<Session["status"]>(session?.status ?? "Held");
  const [date, time] = session?.startsAt.split(" ") ?? [today()];
  // A session can have another time, which then has to be in the list too.
  const times = !time || quarters.includes(time) ? quarters : [...quarters, time].sort();
  const statuses = sessionStatuses.filter((option) => !isBooked || option !== "Booked");
  const isLater = status === "Booked";
  const isNewBooking = isLater && !session;

  return (
    <>
      <fieldset className="flex flex-wrap gap-x-5">
        <legend className="text-sm font-medium">Result</legend>
        {statuses.map((option) => (
          <label key={option} className="flex min-h-11 cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="status"
              value={option}
              checked={option === status}
              onChange={() => setStatus(option)}
              className="size-5 accent-brand"
            />
            {labels[option]}
          </label>
        ))}
      </fieldset>

      {!isBooked && (
        <div className="grid gap-3 @lg:grid-cols-3">
          <Field label="Type">
            <select name="type" defaultValue={session?.type} className={inputStyle}>
              {sessionTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </Field>
          <DateField
            label="Date"
            name="date"
            required
            defaultValue={date}
            min={isNewBooking ? today() : "2000-01-01"}
            max={isLater ? "2099-12-31" : today()}
          />
          <Field label="Time">
            <select
              name="time"
              required
              defaultValue={time ?? ""}
              className={inputStyle}
            >
              <option value="" hidden>
                Choose a time
              </option>
              {times.map((option) => (
                <option key={option} value={option}>
                  {timeOfDay(option)}
                </option>
              ))}
            </select>
          </Field>
        </div>
      )}

      {/* Hidden, not removed, so a wrong click does not lose the notes. */}
      <fieldset hidden={isLater} disabled={isNewBooking} className="space-y-4">
        <Field label="Notes">
          <textarea
            name="notes"
            rows={3}
            defaultValue={session?.notes ?? ""}
            className={inputStyle}
          />
        </Field>
        {!session && <FollowUps />}
      </fieldset>
    </>
  );
}
