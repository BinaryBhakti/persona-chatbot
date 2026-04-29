"use client";

import { PersonaType } from "@/lib/types";
import { personas } from "@/lib/personas";

interface Props {
  persona: PersonaType;
}

export default function TypingIndicator({ persona }: Props) {
  const p = personas[persona];
  const firstName = p.name.split(" ")[0];

  return (
    <div className="flex items-center gap-2 text-gray-500" aria-live="polite">
      <div className="flex gap-1">
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
      </div>
      <span className="text-sm italic">{firstName} is thinking...</span>
    </div>
  );
}
