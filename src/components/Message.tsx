"use client";

import { Message as MessageType } from "@/lib/types";

interface Props {
  message: MessageType;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function Message({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`relative max-w-[85%] sm:max-w-[70%] rounded-lg px-3 py-2 shadow-sm text-sm sm:text-[15px] leading-relaxed ${
          isUser
            ? "bg-[#d9fdd3] text-gray-900 rounded-br-none"
            : "bg-white text-gray-900 rounded-bl-none"
        }`}
      >
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
        <span className="mt-1 block text-right text-[10px] text-gray-500">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}
