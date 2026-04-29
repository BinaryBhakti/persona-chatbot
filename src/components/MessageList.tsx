"use client";

import { useEffect, useRef } from "react";
import { Message as MessageType, PersonaType } from "@/lib/types";
import { personas } from "@/lib/personas";
import { personaTheme } from "@/lib/personaTheme";
import Message from "./Message";
import TypingIndicator from "./TypingIndicator";
import ErrorMessage from "./ErrorMessage";

interface Props {
  messages: MessageType[];
  isLoading: boolean;
  error: string | null;
  activePersona: PersonaType;
  onDismissError?: () => void;
  onSelectSuggestion?: (text: string) => void;
}

function dateLabel(date: Date): string {
  const d = new Date(date);
  const now = new Date();
  const sameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();
  if (sameDay) return "Today";
  return d.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" });
}

export default function MessageList({
  messages,
  isLoading,
  error,
  activePersona,
  onDismissError,
  onSelectSuggestion,
}: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, activePersona]);

  const persona = personas[activePersona];
  const t = personaTheme[activePersona];
  const isEmpty = messages.length === 0 && !isLoading && !error;
  const firstTimestamp = messages[0]?.timestamp;

  return (
    <div className="flex-1 overflow-y-auto scrollbar-soft bg-canvas px-4 sm:px-8 py-6">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
        {isEmpty && (
          <div className="mt-2 sm:mt-8">
            <div className="rounded-2xl border border-line bg-white px-6 py-7 sm:px-8 sm:py-9 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
              <div className="flex items-center gap-3">
                <span
                  className="inline-block h-1.5 w-8 rounded-full"
                  style={{ backgroundColor: t.accent }}
                />
                <span
                  className="text-[10.5px] uppercase tracking-[0.22em]"
                  style={{ color: t.accentInk }}
                >
                  Now speaking with
                </span>
              </div>
              <h2 className="font-serif-display mt-3 text-[30px] leading-tight text-ink">
                {persona.name}
              </h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">
                {persona.title}
              </p>
              <p className="mt-4 text-[13.5px] leading-relaxed text-ink">
                {t.blurb} Pick a question below — or ask your own.
              </p>

              {onSelectSuggestion && (
                <ul className="mt-5 flex flex-col gap-2">
                  {persona.suggestionQuestions.slice(0, 4).map((q) => (
                    <li key={q}>
                      <button
                        type="button"
                        onClick={() => onSelectSuggestion(q)}
                        className="group flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-canvas px-4 py-3 text-left text-[13.5px] text-ink transition-colors hover:border-transparent"
                        style={{
                          ["--hover-bg" as string]: t.accentSoft,
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                            t.accentSoft;
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                            "";
                        }}
                      >
                        <span>{q}</span>
                        <svg
                          viewBox="0 0 20 20"
                          className="h-4 w-4 shrink-0 opacity-50 transition-opacity group-hover:opacity-100"
                          style={{ color: t.accent }}
                        >
                          <path
                            d="M7 5l5 5-5 5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="none"
                          />
                        </svg>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {!isEmpty && firstTimestamp && (
          <div className="mt-1 flex items-center gap-3">
            <div className="h-px flex-1 bg-line" />
            <span className="text-[10.5px] uppercase tracking-[0.18em] text-ink-mute">
              {dateLabel(firstTimestamp)}
            </span>
            <div className="h-px flex-1 bg-line" />
          </div>
        )}

        {messages.map((m) => (
          <Message key={m.id} message={m} activePersona={activePersona} />
        ))}

        {isLoading && <TypingIndicator persona={activePersona} />}

        {error && (
          <div className="mx-auto w-full">
            <ErrorMessage error={error} onDismiss={onDismissError} />
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
