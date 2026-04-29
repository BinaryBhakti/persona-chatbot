"use client";

import { PersonaType } from "@/lib/types";
import { personas } from "@/lib/personas";
import { personaTheme } from "@/lib/personaTheme";
import PersonaAvatar from "./PersonaAvatar";

interface Props {
  activePersona: PersonaType;
  isLoading: boolean;
  onMenu?: () => void;
  onClear?: () => void;
}

export default function ChatHeader({
  activePersona,
  isLoading,
  onMenu,
  onClear,
}: Props) {
  const p = personas[activePersona];
  const t = personaTheme[activePersona];

  return (
    <header className="flex items-center gap-3 border-b border-line bg-surface px-4 sm:px-6 py-3.5">
      {onMenu && (
        <button
          type="button"
          onClick={onMenu}
          className="md:hidden -ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-soft hover:bg-line-soft"
          aria-label="Open menu"
        >
          <svg viewBox="0 0 20 20" className="h-4.5 w-4.5">
            <path
              d="M3 6h14M3 10h14M3 14h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </button>
      )}

      <PersonaAvatar persona={activePersona} size="md" />

      <div className="min-w-0 flex-1">
        <p className="font-serif-display truncate text-[20px] leading-tight text-ink">
          {p.name}
        </p>
        <p className="mt-0.5 flex items-center gap-2 text-[11.5px] text-ink-soft">
          {isLoading ? (
            <span className="flex items-center gap-1.5" style={{ color: t.accent }}>
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: t.accent }}
              />
              {t.shortName} is composing…
            </span>
          ) : (
            <>
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: t.accent }}
              />
              <span className="truncate">{t.role}</span>
            </>
          )}
        </p>
      </div>

      <div className="flex items-center gap-1">
        {onClear && (
          <button
            type="button"
            onClick={onClear}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] text-ink-soft hover:bg-line-soft"
            title="Clear this conversation"
          >
            <svg viewBox="0 0 20 20" className="h-3.5 w-3.5">
              <path
                d="M5 6h10M8 6V4.5A1.5 1.5 0 019.5 3h1A1.5 1.5 0 0112 4.5V6m-5 0v9a1.5 1.5 0 001.5 1.5h3A1.5 1.5 0 0013 15V6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            Clear
          </button>
        )}
        <button
          type="button"
          aria-label="More"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-soft hover:bg-line-soft"
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4">
            <circle cx="10" cy="5" r="1.4" fill="currentColor" />
            <circle cx="10" cy="10" r="1.4" fill="currentColor" />
            <circle cx="10" cy="15" r="1.4" fill="currentColor" />
          </svg>
        </button>
      </div>
    </header>
  );
}
