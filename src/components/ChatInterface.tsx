"use client";

import { useCallback, useState } from "react";
import { useChat } from "@/hooks/useChat";
import Sidebar from "./Sidebar";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import InputArea from "./InputArea";

export default function ChatInterface() {
  const {
    threads,
    messages,
    activePersona,
    isLoading,
    loadingPersona,
    error,
    sendMessage,
    switchPersona,
    clearActiveThread,
    dismissError,
  } = useChat();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pendingDraft, setPendingDraft] = useState<string>("");

  const handleSwitch = useCallback(
    (id: typeof activePersona) => {
      switchPersona(id);
      setDrawerOpen(false);
    },
    [switchPersona]
  );

  const handleSelectSuggestion = useCallback((text: string) => {
    setPendingDraft(text);
  }, []);

  return (
    <div className="flex h-[100dvh] w-full bg-canvas">
      {/* Desktop sidebar */}
      <div className="hidden md:flex md:w-[320px] lg:w-[360px] md:shrink-0 md:border-r md:border-line">
        <Sidebar
          activePersona={activePersona}
          threads={threads}
          loadingPersona={loadingPersona}
          onSwitch={handleSwitch}
        />
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-0 z-30 transition-opacity ${
          drawerOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!drawerOpen}
      >
        <button
          aria-label="Close drawer overlay"
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-ink/30"
        />
        <div
          className={`absolute left-0 top-0 h-full w-[88%] max-w-[340px] border-r border-line bg-canvas transition-transform ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <Sidebar
            activePersona={activePersona}
            threads={threads}
            loadingPersona={loadingPersona}
            onSwitch={handleSwitch}
            onClose={() => setDrawerOpen(false)}
          />
        </div>
      </div>

      {/* Chat pane */}
      <main className="flex min-w-0 flex-1 flex-col">
        <ChatHeader
          activePersona={activePersona}
          isLoading={isLoading}
          onMenu={() => setDrawerOpen(true)}
          onClear={messages.length > 0 ? clearActiveThread : undefined}
        />
        <MessageList
          messages={messages}
          isLoading={isLoading}
          error={error}
          activePersona={activePersona}
          onDismissError={dismissError}
          onSelectSuggestion={handleSelectSuggestion}
        />
        <InputArea
          activePersona={activePersona}
          isLoading={isLoading}
          onSendMessage={sendMessage}
          externalValue={pendingDraft}
          onConsumeExternal={() => setPendingDraft("")}
        />
      </main>
    </div>
  );
}
