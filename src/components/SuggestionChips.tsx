"use client";

import { PersonaType } from "@/lib/types";
import { SUGGESTION_CHIPS } from "@/lib/constants";

interface Props {
  persona: PersonaType;
  onSelect: (text: string) => void;
  disabled?: boolean;
}

export default function SuggestionChips({ persona, onSelect, disabled }: Props) {
  const chips = SUGGESTION_CHIPS[persona];

  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <button
          key={chip}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(chip)}
          className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs sm:text-sm text-gray-700 hover:bg-gray-50 hover:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {chip}
        </button>
      ))}
    </div>
  );
}
