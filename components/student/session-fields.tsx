"use client";

import { useState } from "react";
import { FollowUps } from "@/components/student/follow-ups";
import { Field, inputStyle } from "@/components/ui/field";
import { TODAY } from "@/lib/dates";
import { type Session, sessionStatuses, sessionTypes } from "@/lib/types";

const labels: Record<Session["status"], string> = {
  Held: "It took place",
  Missed: "Student missed it",
  Booked: "Booked for later",
};

/** A booked session already has a type and a time, so only its result is asked. */
export function SessionFields({ isBooked }: { isBooked: boolean }) {
  const [status, setStatus] = useState<Session["status"]>("Held");
  const statuses = sessionStatuses.filter((option) => !isBooked || option !== "Booked");
  const isLater = status === "Booked";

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
            <select name="type" className={inputStyle}>
              {sessionTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </Field>
          <Field label="Date">
            <input
              name="date"
              type="date"
              required
              defaultValue={TODAY}
              min={isLater ? TODAY : "2000-01-01"}
              max={isLater ? "2099-12-31" : TODAY}
              className={inputStyle}
            />
          </Field>
          <Field label="Time">
            <input name="time" type="time" required className={inputStyle} />
          </Field>
        </div>
      )}

      {/* Hidden, not removed, so a wrong click does not lose the notes. */}
      <fieldset hidden={isLater} disabled={isLater} className="space-y-4">
        <Field label="Notes">
          <textarea name="notes" rows={3} className={inputStyle} />
        </Field>
        <FollowUps />
      </fieldset>
    </>
  );
}
