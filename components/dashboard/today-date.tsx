import { io } from "next/cache";
import { longDate, today } from "@/lib/dates";

export async function TodayDate() {
  // Without this, Next.js would keep the date of the day the app was built.
  await io();
  return longDate(today());
}
