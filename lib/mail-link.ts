import type { EmailDraft } from "@/lib/types";

/** A link that opens the draft in the counselor's own email program. */
export function mailLink(address: string, { subject, text }: EmailDraft) {
  // In a mail link every line ends with both signs.
  const body = text.replace(/\r?\n/g, "\r\n");
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
