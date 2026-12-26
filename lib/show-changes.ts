import { revalidatePath } from "next/cache";

/** For after a save. Every page shows the change, also a page that was loaded ahead. */
export function showChanges() {
  revalidatePath("/", "layout");
}
