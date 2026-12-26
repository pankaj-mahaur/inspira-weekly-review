import { useState } from "react";

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export type ChatStatus = "ready" | "waiting" | "failed";

/** The conversation. It is not saved, so it is gone after a reload. */
export function useChat(studentId: number | null) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>("ready");

  async function send(conversation: ChatMessage[]) {
    setMessages(conversation);
    setStatus("waiting");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ messages: conversation.slice(-5), studentId }),
      });
      const { answer } = await response.json();
      setMessages([...conversation, { role: "assistant", content: answer }]);
      setStatus("ready");
    } catch {
      setStatus("failed");
    }
  }

  function ask(question: string) {
    // A question without an answer makes room for the new one.
    const answered = status === "failed" ? messages.slice(0, -1) : messages;
    send([...answered, { role: "user", content: question }]);
  }

  return { messages, status, ask, tryAgain: () => send(messages) };
}
