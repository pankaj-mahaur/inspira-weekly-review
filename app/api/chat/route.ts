import type { Message } from "@/lib/ask-model";
import { askModels } from "@/lib/chat/ask-models";
import { caseloadText } from "@/lib/chat/caseload-text";
import { instructions } from "@/lib/chat/instructions";
import { checkStudents } from "@/lib/checks";
import { listStudents } from "@/lib/db/students";

type Question = { messages: Message[]; studentId: number | null };

/** A route and not a server action: actions wait for each other, so a save would wait too. */
export async function POST(request: Request) {
  const { messages, studentId }: Question = await request.json();
  const students = checkStudents(await listStudents());
  const openStudent = students.find(({ id }) => id === studentId);
  // Only the app writes system messages, so one that comes with a question is left out.
  const talk = messages.filter(({ role }) => role === "user" || role === "assistant");

  // The records come first, because models charge less for a start they have read before.
  const conversation: Message[] = [
    { role: "system", content: `${instructions}\n\nRECORDS\n${caseloadText(students)}` },
    ...talk,
  ];
  if (openStudent) {
    // Comes last, because the talk before it may be about another student.
    conversation.push({
      role: "system",
      content: `The counselor has the page of ${openStudent.name} open. "This student" means ${openStudent.name}: start the answer with the full name.`,
    });
  }

  try {
    const answer = await askModels(conversation);
    const named = students.filter(({ name }) => answer.includes(name));
    return Response.json({ answer, students: named.map(({ id, name }) => ({ id, name })) });
  } catch (error) {
    console.error("The chat could not answer", error);
    return new Response(null, { status: 503 });
  }
}
