"use client";

import { Message, PersonaType } from "@/lib/types";
import { personas } from "@/lib/personas";
import { personaTheme } from "@/lib/personaTheme";
import { PERSONA_ORDER } from "@/lib/constants";
import PersonaAvatar from "./PersonaAvatar";

interface Props {
  activePersona: PersonaType;
  threads: Record<PersonaType, Message[]>;
  loadingPersona?: PersonaType | null;
  onSwitch: (p: PersonaType) => void;
  onClose?: () => void;
}

function previewOf(messages: Message[], fallback: string): string {
  const last = messages[messages.length - 1];
  if (!last) return fallback;
  const text = last.content.replace(/\s+/g, " ").trim();
  const prefix = last.role === "user" ? "You: " : "";
  const full = prefix + text;
  return full.length > 64 ? full.slice(0, 62) + "…" : full;
}

function timeLabel(messages: Message[]): string {
  const last = messages[messages.length - 1];
  if (!last) return "";
  const d = new Date(last.timestamp);
  const now = new Date();
  const sameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();
  if (sameDay) {
    return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

export default function Sidebar({
  activePersona,
  threads,
  loadingPersona,
  onSwitch,
  onClose,
}: Props) {
  return (
    <aside className="flex h-full w-full flex-col bg-canvas">
      <div className="flex items-start justify-between px-5 pt-6 pb-4">
        <div>
          <h1 className="font-serif-display text-[28px] leading-none text-ink">
            Voices
          </h1>
          <p className="mt-1.5 text-[10.5px] uppercase tracking-[0.2em] text-ink-mute">
            Three mentors · One canvas
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-soft hover:bg-line-soft md:hidden"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4">
              <path
                d="M6 6l8 8M14 6l-8 8"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </button>
        )}
      </div>

      <div className="px-5 pb-3">
        <div className="h-px w-full bg-line" />
      </div>

      <nav className="flex-1 overflow-y-auto scrollbar-soft px-3 pb-6">
        <ul className="flex flex-col gap-1">
          {PERSONA_ORDER.map((id) => {
            const p = personas[id];
            const t = personaTheme[id];
            const active = id === activePersona;
            const typing = loadingPersona === id;
            const msgs = threads[id] ?? [];
            const preview = previewOf(msgs, t.blurb);
            const time = timeLabel(msgs);
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onSwitch(id)}
                  className={`group relative flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition-colors ${
                    active
                      ? "bg-white shadow-[0_1px_0_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.12)]"
                      : "hover:bg-line-soft"
                  }`}
                >
                  {active && (
                    <span
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full"
                      style={{ backgroundColor: t.accent }}
                      aria-hidden
                    />
                  )}
                  <PersonaAvatar persona={id} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-[14px] font-semibold text-ink">
                        {p.name}
                      </span>
                      {time && (
                        <span className="tabular shrink-0 text-[11px] text-ink-mute">
                          {time}
                        </span>
                      )}
                    </div>
                    <p
                      className="mt-0.5 truncate text-[12.5px]"
                      style={{ color: typing ? t.accent : "var(--ink-soft)" }}
                    >
                      {typing ? "typing…" : preview}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 rounded-xl border border-line bg-white/60 p-4">
          <p className="font-serif-display text-[15px] text-ink">A note.</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-ink-soft">
            Each voice runs its own thread. Switching personas starts a fresh
            conversation — the way each of them would prefer.
          </p>
        </div>
      </nav>

      <div className="px-5 pb-5 pt-3">
        <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.18em] text-ink-mute">
          <span>Scaler Voices</span>
          <span className="tabular">v1.0</span>
        </div>
      </div>
    </aside>
  );
}
