"use client";

import { useEffect, useRef } from "react";
import { Message as MessageType, PersonaType } from "@/lib/types";
import { personas } from "@/lib/personas";
import Message from "./Message";
import TypingIndicator from "./TypingIndicator";
import ErrorMessage from "./ErrorMessage";

interface Props {
  messages: MessageType[];
  isLoading: boolean;
  error: string | null;
  activePersona: PersonaType;
  onDismissError?: () => void;
}

export default function MessageList({
  messages,
  isLoading,
  error,
  activePersona,
  onDismissError,
}: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, activePersona]);

  const persona = personas[activePersona];
  const isEmpty = messages.length === 0 && !isLoading && !error;

  return (
    <div
      className="flex-1 overflow-y-auto px-3 sm:px-6 py-4"
      style={{
        backgroundColor: "#efeae2",
        backgroundImage:
          "radial-gradient(rgba(0,0,0,0.04) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-2">
        {isEmpty && (
          <div className="mx-auto mt-6 max-w-md rounded-xl bg-white/90 p-5 text-center shadow-sm">
            <p className="text-sm font-semibold text-gray-900">
              Start chatting with {persona.name}
            </p>
            <p className="mt-1 text-xs text-gray-500">{persona.title}</p>
            <p className="mt-3 text-sm text-gray-600">
              Pick a suggestion below or type your own message.
            </p>
          </div>
        )}

        {messages.map((m) => (
          <Message key={m.id} message={m} />
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="rounded-lg rounded-bl-none bg-white px-3 py-2 shadow-sm">
              <TypingIndicator persona={activePersona} />
            </div>
          </div>
        )}

        {error && (
          <div className="mx-auto w-full max-w-md">
            <ErrorMessage error={error} onDismiss={onDismissError} />
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
