import { askModel, paidModel } from "@/lib/ask-model";
import type { Ask } from "@/lib/essay-review/review-essay";

/** An essay is private, so it only goes to companies that promise to keep nothing. */
export const askInPrivate: Ask = ({ name, instructions, schema, time }, text) =>
  askModel(
    paidModel,
    [
      { role: "system", content: instructions },
      { role: "user", content: text },
    ],
    AbortSignal.timeout(time),
    {
      // Thinking first took up to 45 seconds and cut answers off.
      reasoning: { enabled: false },
      max_tokens: 5000,
      response_format: { type: "json_schema", json_schema: { name, strict: true, schema } },
      provider: {
        zdr: true,
        require_parameters: true,
        only: ["together", "fireworks", "baseten"],
        sort: "throughput",
      },
    },
  );
