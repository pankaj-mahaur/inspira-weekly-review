export type Message = { role: "system" | "user" | "assistant"; content: string };

type Model = { id: string; effort: "low" | "none" };

/** Asked one after the other. The server stops a request after 30 seconds, so they take 25 at most. */
const rounds: { time: number; models: Model[] }[] = [
  // Paid, and served by many companies, so it nearly always answers.
  {
    time: 8_000,
    models: [{ id: "deepseek/deepseek-v4.1-flash-1214", effort: "low" }],
  },
  // Free models are often busy, so three are asked at the same time.
  {
    time: 9_000,
    models: [
      { id: "prime-intellect/intellect-4:free", effort: "low" },
      { id: "particle-ai/particle-1:free", effort: "low" },
      { id: "nvidia/nemotron-3.5-super-vl:free", effort: "low" },
    ],
  },
  // Less clever or slower. Lightning takes too long when it thinks first.
  {
    time: 8_000,
    models: [
      { id: "nvidia/nemotron-3.5-lightning:free", effort: "none" },
      { id: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free", effort: "low" },
      { id: "recursive/flint-v1.1:free", effort: "low" },
    ],
  },
];

export async function askModels(messages: Message[]) {
  for (const { models, time } of rounds) {
    try {
      return await firstAnswer(models, messages, time);
    } catch (error) {
      console.error("No answer in this round", error);
    }
  }
  throw new Error("No model answered");
}

/** Stops the other models as soon as one has answered. */
async function firstAnswer(models: Model[], messages: Message[], time: number) {
  const answered = new AbortController();
  const signal = AbortSignal.any([answered.signal, AbortSignal.timeout(time)]);

  try {
    return await Promise.any(models.map((model) => ask(model, messages, signal)));
  } finally {
    answered.abort();
  }
}

async function ask({ id, effort }: Model, messages: Message[], signal: AbortSignal) {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}` },
    body: JSON.stringify({ model: id, messages, reasoning: { effort }, max_tokens: 3000 }),
    signal,
  });
  const { choices, error } = await response.json();

  // An answer that was cut off or is empty counts as no answer.
  const [choice] = choices ?? [];
  const answer: string | undefined = choice?.message.content?.trim();
  if (choice?.finish_reason !== "stop" || !answer) {
    throw new Error(`${id}: ${error?.message ?? choice?.finish_reason}`);
  }
  return answer;
}
