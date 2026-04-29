"use client";

import { KeyboardEvent, useEffect, useRef, useState } from "react";
import { PersonaType } from "@/lib/types";
import { PERSONA_PLACEHOLDERS } from "@/lib/constants";
import { personaTheme } from "@/lib/personaTheme";

interface Props {
  activePersona: PersonaType;
  isLoading: boolean;
  onSendMessage: (message: string) => void;
  externalValue?: string;
  onConsumeExternal?: () => void;
}

export default function InputArea({
  activePersona,
  isLoading,
  onSendMessage,
  externalValue,
  onConsumeExternal,
}: Props) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const t = personaTheme[activePersona];

  useEffect(() => {
    setValue("");
  }, [activePersona]);

  useEffect(() => {
    if (externalValue !== undefined && externalValue !== "") {
      setValue(externalValue);
      onConsumeExternal?.();
      requestAnimationFrame(() => textareaRef.current?.focus());
    }
  }, [externalValue, onConsumeExternal]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [value]);

  const handleSubmit = () => {
    if (isLoading) return;
    const trimmed = value.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setValue("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const canSend = !isLoading && value.trim().length > 0;

  return (
    <div className="border-t border-line bg-surface">
      <div className="mx-auto w-full max-w-2xl px-4 sm:px-8 py-4">
        <div
          className="group flex items-end gap-2 rounded-2xl border border-line bg-canvas px-3 py-2 transition-colors focus-within:border-ink/20 focus-within:bg-white"
        >
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            placeholder={PERSONA_PLACEHOLDERS[activePersona]}
            rows={1}
            aria-label={`Message ${t.shortName}`}
            className="flex-1 resize-none bg-transparent px-2 py-2 text-[14.5px] text-ink placeholder-ink-mute focus:outline-none disabled:cursor-not-allowed"
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canSend}
            aria-label="Send message"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-all disabled:opacity-25"
            style={{
              backgroundColor: canSend ? t.accent : "var(--ink)",
            }}
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
              <path d="M3.4 2.7a.9.9 0 00-1.2 1.1l1.7 5.3a.7.7 0 00.55.48l7.9 1.13a.18.18 0 010 .36l-7.9 1.13a.7.7 0 00-.55.48l-1.7 5.3a.9.9 0 001.2 1.1l14.7-7.05a.9.9 0 000-1.62L3.4 2.7z" />
            </svg>
          </button>
        </div>
        <p className="mt-2 px-2 text-[10.5px] uppercase tracking-[0.18em] text-ink-mute">
          Enter to send · Shift + Enter for newline
        </p>
      </div>
    </div>
  );
}
