import type { Group } from "@/lib/checks";

export const groupColors: Record<Group, { text: string; fill: string }> = {
  "Needs attention": { text: "text-attention-ink", fill: "bg-attention" },
  "Check soon": { text: "text-soon-ink", fill: "bg-soon" },
  "Nothing flagged": { text: "text-quiet", fill: "bg-calm" },
};
