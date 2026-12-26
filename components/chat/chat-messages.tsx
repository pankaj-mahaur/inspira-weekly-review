import { useEffect, useRef } from "react";
import { ChatAnswer } from "@/components/chat/chat-answer";
import type { ChatMessage, ChatStatus } from "@/components/chat/use-chat";
import { mainButton } from "@/components/ui/button-styles";

type ChatMessagesProps = {
  messages: ChatMessage[];
  status: ChatStatus;
  onTryAgain: () => void;
  onOpenStudent: () => void;
};

export function ChatMessages({
  messages,
  status,
  onTryAgain,
  onOpenStudent,
}: ChatMessagesProps) {
  const lastQuestionRef = useRef<HTMLParagraphElement>(null);
  const lastQuestion = messages.findLastIndex(({ role }) => role === "user");

  // Shows the last question at the top, with its answer below it.
  useEffect(() => {
    lastQuestionRef.current?.scrollIntoView({ block: "start" });
  }, [messages, status]);

  return (
    <div role="log" className="space-y-3">
      {messages.map(({ role, content, students = [] }, index) =>
        role === "user" ? (
          <p
            key={index}
            ref={index === lastQuestion ? lastQuestionRef : null}
            className="ml-auto w-fit max-w-[85%] scroll-mt-4 rounded-card bg-selected px-3 py-2 text-selected-ink"
          >
            {content}
          </p>
        ) : (
          <ChatAnswer
            key={index}
            text={content}
            students={students}
            onOpenStudent={onOpenStudent}
          />
        ),
      )}
      {status === "waiting" && <p className="text-quiet">Looking through your students...</p>}
      {status === "failed" && (
        <>
          <p>
            I cannot answer right now. Your student list is already sorted, most urgent first.
          </p>
          <button type="button" onClick={onTryAgain} className={mainButton}>
            Try again
          </button>
        </>
      )}
    </div>
  );
}
