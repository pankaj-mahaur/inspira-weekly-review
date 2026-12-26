export type Message = { role: "system" | "user" | "assistant"; content: string };

// Served by many companies, so it nearly always answers. It needs a little credit.
const paidModel = "deepseek/deepseek-v4.1-flash-1214";

// Free models are often busy, so all three are asked at the same time.
const freeModels = [
  "prime-intellect/intellect-4:free",
  "particle-ai/particle-1:free",
  "nvidia/nemotron-3.5-super-vl:free",
];

/** The server stops a request after 30 seconds, so both rounds together take 25 at most. */
export async function askModels(messages: Message[]) {
  try {
    return await firstAnswer([paidModel], messages, 10_000);
  } catch (error) {
    console.error("DeepSeek did not answer", error);
    return await firstAnswer(freeModels, messages, 15_000);
  }
}

/** Stops the other models as soon as one has answered. */
async function firstAnswer(models: string[], messages: Message[], time: number) {
  const answered = new AbortController();
  const signal = AbortSignal.any([answered.signal, AbortSignal.timeout(time)]);

  try {
    return await Promise.any(models.map((model) => ask(model, messages, signal)));
  } finally {
    answered.abort();
  }
}

async function ask(model: string, messages: Message[], signal: AbortSignal) {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}` },
    body: JSON.stringify({ model, messages, reasoning: { effort: "low" }, max_tokens: 3000 }),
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
