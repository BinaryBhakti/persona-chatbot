"use client";

import {
  KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { PersonaType } from "@/lib/types";
import { PERSONA_PLACEHOLDERS } from "@/lib/constants";
import SuggestionChips from "./SuggestionChips";

interface Props {
  activePersona: PersonaType;
  isLoading: boolean;
  hasMessages: boolean;
  onSendMessage: (message: string) => void;
}

export default function InputArea({
  activePersona,
  isLoading,
  hasMessages,
  onSendMessage,
}: Props) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setValue("");
  }, [activePersona]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [value]);

  const handleSelectSuggestion = (text: string) => {
    setValue(text);
    textareaRef.current?.focus();
  };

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

  return (
    <div className="border-t border-gray-200 bg-white">
      <div className="mx-auto w-full max-w-3xl px-4 py-3 sm:py-4 flex flex-col gap-3">
        {!hasMessages && (
          <SuggestionChips
            persona={activePersona}
            onSelect={handleSelectSuggestion}
            disabled={isLoading}
          />
        )}

        <div className="flex items-end gap-2">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            placeholder={PERSONA_PLACEHOLDERS[activePersona]}
            rows={1}
            className="flex-1 resize-none rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm sm:text-base text-gray-900 placeholder-gray-400 focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200 disabled:bg-gray-50 disabled:cursor-not-allowed"
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading || !value.trim()}
            aria-label="Send message"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-gray-900 text-white px-4 font-medium text-sm hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M3.105 2.289a.75.75 0 00-.826.95l1.414 4.949A.75.75 0 004.42 8.7l7.823 1.118a.2.2 0 010 .395L4.42 11.331a.75.75 0 00-.727.512L2.279 16.79a.75.75 0 00.95.826l14.5-5.5a.75.75 0 000-1.4l-14.624-5.427z" />
            </svg>
          </button>
        </div>
        <p className="text-[11px] text-gray-400 text-center sm:text-left">
          Press Enter to send · Shift+Enter for a new line
        </p>
      </div>
    </div>
  );
}
