"use client";

import { useChat } from "@/hooks/useChat";
import PersonaSwitcher from "./PersonaSwitcher";
import MessageList from "./MessageList";
import InputArea from "./InputArea";

export default function ChatInterface() {
  const {
    messages,
    activePersona,
    isLoading,
    error,
    sendMessage,
    switchPersona,
    dismissError,
  } = useChat();

  return (
    <div className="flex h-[100dvh] flex-col bg-gray-50">
      <header className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
        <div className="mx-auto w-full max-w-3xl px-4 py-3 sm:py-4">
          <PersonaSwitcher activePersona={activePersona} onSwitch={switchPersona} />
        </div>
      </header>

      <MessageList
        messages={messages}
        isLoading={isLoading}
        error={error}
        activePersona={activePersona}
        onDismissError={dismissError}
      />

      <InputArea
        activePersona={activePersona}
        isLoading={isLoading}
        hasMessages={messages.length > 0}
        onSendMessage={sendMessage}
      />
    </div>
  );
}
