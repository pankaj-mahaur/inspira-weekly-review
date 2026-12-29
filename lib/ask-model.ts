export type Message = { role: "system" | "user" | "assistant"; content: string };

// Served by many companies, so it nearly always answers. It needs a little credit.
export const paidModel = "deepseek/deepseek-v4.1-flash-1214";

/** Asks one model one time. The settings go into the request as they are. */
export async function askModel(
  model: string,
  messages: Message[],
  signal: AbortSignal,
  settings: Record<string, unknown>,
) {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}` },
    body: JSON.stringify({ model, messages, ...settings }),
    signal,
  });
  const { choices, error } = await response.json();

  // An answer that was cut off or is empty counts as no answer.
  const [choice] = choices ?? [];
  const answer: string | undefined = choice?.message.content?.trim();
  if (choice?.finish_reason !== "stop" || !answer) {
    throw new Error(`${model}: ${error?.message ?? choice?.finish_reason}`);
  }
  return answer;
}
