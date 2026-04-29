"use client";

import { Message as MessageType, PersonaType } from "@/lib/types";
import { personaTheme } from "@/lib/personaTheme";
import PersonaAvatar from "./PersonaAvatar";

interface Props {
  message: MessageType;
  activePersona: PersonaType;
}

function formatTime(date: Date): string {
  return new Date(date).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function Message({ message, activePersona }: Props) {
  const isUser = message.role === "user";
  const t = personaTheme[activePersona];

  if (isUser) {
    return (
      <div className="msg-in flex items-end justify-end gap-2">
        <div
          className="max-w-[85%] sm:max-w-[68%] rounded-bubble rounded-br-md px-4 py-2.5 text-[14.5px] leading-relaxed shadow-[0_1px_0_rgba(0,0,0,0.04)]"
          style={{
            backgroundColor: t.accent,
            color: "white",
          }}
        >
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
          <span className="mt-1 block text-right text-[10.5px] tabular text-white/70">
            {formatTime(message.timestamp)}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="msg-in flex items-end gap-2">
      <PersonaAvatar persona={activePersona} size="sm" />
      <div className="max-w-[85%] sm:max-w-[68%] rounded-bubble rounded-bl-md border border-line bg-surface px-4 py-2.5 text-[14.5px] leading-relaxed text-ink shadow-[0_1px_0_rgba(0,0,0,0.02)]">
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
        <span className="mt-1 block text-right text-[10.5px] tabular text-ink-mute">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}
