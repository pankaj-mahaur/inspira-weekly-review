import { askModel, type Message, paidModel } from "@/lib/ask-model";

// Free models are often busy, so all three are asked at the same time.
const freeModels = [
  "prime-intellect/intellect-4:free",
  "particle-ai/particle-1:free",
  "nvidia/nemotron-3.5-super-vl:free",
];

const settings = { reasoning: { effort: "low" }, max_tokens: 3000 };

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
    return await Promise.any(models.map((model) => askModel(model, messages, signal, settings)));
  } finally {
    answered.abort();
  }
}
