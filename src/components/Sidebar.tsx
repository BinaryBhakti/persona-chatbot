"use client";

import { Message, PersonaType } from "@/lib/types";
import { personas } from "@/lib/personas";
import { PERSONA_ORDER } from "@/lib/constants";

interface Props {
  threads: Record<PersonaType, Message[]>;
  activePersona: PersonaType;
  loadingPersona: PersonaType | null;
  onSelect: (persona: PersonaType) => void;
}

const accent: Record<PersonaType, string> = {
  anshuman: "bg-red-500",
  kshitij: "bg-violet-500",
  abhimanyu: "bg-cyan-500",
};

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

function formatTime(date: Date): string {
  const now = new Date();
  const sameDay =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();
  if (sameDay) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (
    date.getFullYear() === yesterday.getFullYear() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getDate() === yesterday.getDate()
  ) {
    return "Yesterday";
  }
  return date.toLocaleDateString([], { day: "2-digit", month: "short" });
}

export default function Sidebar({
  threads,
  activePersona,
  loadingPersona,
  onSelect,
}: Props) {
  return (
    <aside className="flex h-full w-full flex-col bg-white">
      <header className="border-b border-gray-200 bg-[#f0f2f5] px-4 py-3">
        <h1 className="text-base font-semibold text-gray-900">Chats</h1>
        <p className="text-xs text-gray-500">Three Scaler mentors · powered by Gemini</p>
      </header>

      <ul className="flex-1 overflow-y-auto">
        {PERSONA_ORDER.map((id) => {
          const p = personas[id];
          const thread = threads[id];
          const last = thread[thread.length - 1];
          const isActive = id === activePersona;
          const isTyping = loadingPersona === id;

          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => onSelect(id)}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors border-b border-gray-100 ${
                  isActive
                    ? "bg-gray-100"
                    : "bg-white hover:bg-gray-50"
                }`}
              >
                <span
                  className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-white text-sm font-semibold ${accent[id]}`}
                  aria-hidden
                >
                  {initials(p.name)}
                </span>
                <span className="flex flex-1 flex-col min-w-0">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-gray-900">
                      {p.name}
                    </span>
                    {last && (
                      <span className="flex-shrink-0 text-[11px] text-gray-500">
                        {formatTime(last.timestamp)}
                      </span>
                    )}
                  </span>
                  <span className="truncate text-xs text-gray-500">
                    {isTyping ? (
                      <span className="italic text-emerald-600">typing…</span>
                    ) : last ? (
                      <>
                        {last.role === "user" ? "You: " : ""}
                        {last.content}
                      </>
                    ) : (
                      <span className="italic">Tap to start chatting</span>
                    )}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
