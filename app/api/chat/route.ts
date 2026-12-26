import { askModels, type Message } from "@/lib/chat/ask-models";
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

  const content = [
    instructions,
    openStudent &&
      `The counselor has the page of ${openStudent.name} open. "This student" means ${openStudent.name}: start the answer with the full name.`,
    `RECORDS\n${caseloadText(students)}`,
  ]
    .filter(Boolean)
    .join("\n\n");

  try {
    const answer = await askModels([{ role: "system", content }, ...messages]);
    const named = students.filter(({ name }) => answer.includes(name));
    return Response.json({ answer, students: named.map(({ id, name }) => ({ id, name })) });
  } catch (error) {
    console.error("The chat could not answer", error);
    return new Response(null, { status: 503 });
  }
}
