"use client";

import { PersonaType } from "@/lib/types";
import { personas } from "@/lib/personas";

interface Props {
  activePersona: PersonaType;
  isLoading: boolean;
  onBack?: () => void;
  onClear?: () => void;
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

export default function ChatHeader({
  activePersona,
  isLoading,
  onBack,
  onClear,
}: Props) {
  const p = personas[activePersona];
  const firstName = p.name.split(" ")[0];

  return (
    <header className="flex items-center gap-3 border-b border-gray-200 bg-[#f0f2f5] px-3 sm:px-4 py-2.5">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="md:hidden -ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-700 hover:bg-gray-200"
          aria-label="Back to chats"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path
              fillRule="evenodd"
              d="M12.79 5.23a.75.75 0 010 1.06L9.06 10l3.73 3.71a.75.75 0 11-1.06 1.06l-4.25-4.24a.75.75 0 010-1.06l4.25-4.24a.75.75 0 011.06 0z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}

      <span
        className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-white text-sm font-semibold ${accent[activePersona]}`}
        aria-hidden
      >
        {initials(p.name)}
      </span>

      <div className="flex-1 min-w-0">
        <p className="truncate text-sm font-semibold text-gray-900">{p.name}</p>
        <p className="truncate text-[11px] text-gray-500">
          {isLoading ? (
            <span className="italic text-emerald-600">{firstName} is typing…</span>
          ) : (
            p.title
          )}
        </p>
      </div>

      {onClear && (
        <button
          type="button"
          onClick={onClear}
          className="ml-1 rounded-full px-2.5 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-200"
          aria-label="Clear this conversation"
          title="Clear this conversation"
        >
          Clear
        </button>
      )}
    </header>
  );
}
