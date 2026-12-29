import { getDb } from "@/lib/db/connection";
import { getEssay } from "@/lib/db/essays";
import { askInPrivate } from "@/lib/essay-review/ask-in-private";
import { reviewOnce } from "@/lib/essay-review/review-once";
import { showChanges } from "@/lib/show-changes";

/** A route and not a server action: actions wait for each other, so a save would wait too. */
export async function POST(request: Request) {
  const { studentId }: { studentId: number } = await request.json();
  const essay = await getEssay(Number(studentId));
  if (!essay) return new Response(null, { status: 404 });

  try {
    await reviewOnce(await getDb(), essay, askInPrivate);
  } catch (error) {
    console.error("The essay could not be reviewed", error);
    return new Response(null, { status: 503 });
  }
  showChanges();
  return new Response(null, { status: 204 });
}
