"use client";

import { useParams } from "next/navigation";
import { type SubmitEvent, useId, useRef, useState } from "react";
import { ChatMessages } from "@/components/chat/chat-messages";
import { ReadyQuestions } from "@/components/chat/ready-questions";
import { useChat } from "@/components/chat/use-chat";
import { mainButton } from "@/components/ui/button-styles";
import { inputStyle } from "@/components/ui/field";

/** The round button on every page, and the small chat it opens. */
export function Chat() {
  const { id } = useParams<{ id?: string }>();
  const { messages, status, ask, tryAgain } = useChat(id ? Number(id) : null);
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const isWaiting = status === "waiting";

  function close() {
    panelRef.current?.hidePopover();
    buttonRef.current?.focus();
  }

  /** On a phone the chat covers the page that opens. */
  function showPage() {
    if (matchMedia("(width < 40rem)").matches) panelRef.current?.hidePopover();
  }

  function askReady(question: string) {
    if (!isWaiting) ask(question);
  }

  function askTyped(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isWaiting) return;
    ask(String(new FormData(event.currentTarget).get("question")));
    event.currentTarget.reset();
  }

  return (
    <div
      onKeyDown={({ key }) => {
        if (key === "Escape") close();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        popoverTarget={panelId}
        aria-label="Ask about your students"
        className="fixed right-4 bottom-20 z-20 grid size-14 cursor-pointer place-items-center rounded-full bg-brand text-white shadow-lg hover:bg-selected-ink lg:right-2 lg:bottom-6"
      >
        <svg aria-hidden viewBox="0 0 20 20" className="size-6 fill-none stroke-current stroke-[1.5]">
          <path d="M3 4.5h14v9.5H9.5L6 17v-3H3zM6.5 8h7M6.5 10.5h4" />
        </svg>
      </button>
      <section
        ref={panelRef}
        id={panelId}
        popover="manual"
        onToggle={({ newState }) => setIsOpen(newState === "open")}
        aria-label="Ask about your students"
        className="chat"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line py-2 pr-3 pl-4">
            <h2 className="font-serif text-lg font-semibold">Ask about your students</h2>
            <button
              type="button"
              onClick={close}
              className="min-h-11 cursor-pointer rounded-full px-3 font-semibold text-brand hover:bg-calm"
            >
              Close
            </button>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain p-4">
            <p className="text-quiet">
              Ask about your students or this app. I read the same records you see and cannot
              change them.
            </p>
            <ChatMessages
              messages={messages}
              status={status}
              isOpen={isOpen}
              onTryAgain={tryAgain}
              onOpenStudent={showPage}
            />
            <ReadyQuestions isStudentPage={Boolean(id)} onAsk={askReady} />
          </div>
          <form onSubmit={askTyped} className="border-t border-line p-3">
            <div className="flex items-end gap-2">
              <input
                name="question"
                required
                maxLength={300}
                autoComplete="off"
                aria-label="Your question"
                placeholder="Your question"
                className={inputStyle}
              />
              <button className={mainButton}>Send</button>
            </div>
            <p className="mt-2 text-sm text-quiet">
              Written by AI. Check the student&apos;s page before you act.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
