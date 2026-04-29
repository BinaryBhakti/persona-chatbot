"use client";

import { PersonaType } from "@/lib/types";
import { personaTheme } from "@/lib/personaTheme";
import PersonaAvatar from "./PersonaAvatar";

interface Props {
  persona: PersonaType;
}

export default function TypingIndicator({ persona }: Props) {
  const t = personaTheme[persona];
  return (
    <div className="msg-in flex items-end gap-2" aria-live="polite">
      <PersonaAvatar persona={persona} size="sm" />
      <div className="rounded-bubble rounded-bl-md border border-line bg-surface px-4 py-3 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
        <div className="flex items-center gap-1.5">
          <span
            className="pulse-dot inline-block h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: t.accent, animationDelay: "-0.3s" }}
          />
          <span
            className="pulse-dot inline-block h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: t.accent, animationDelay: "-0.15s" }}
          />
          <span
            className="pulse-dot inline-block h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: t.accent }}
          />
        </div>
      </div>
    </div>
  );
}
