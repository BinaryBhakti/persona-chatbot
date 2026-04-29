"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChatApiResponse, Message, PersonaType } from "@/lib/types";
import { PERSONA_ORDER } from "@/lib/constants";

const STORAGE_KEY = "persona-chatbot:threads:v1";

type Threads = Record<PersonaType, Message[]>;

const emptyThreads = (): Threads => ({
  anshuman: [],
  kshitij: [],
  abhimanyu: [],
});

function loadThreads(): Threads {
  if (typeof window === "undefined") return emptyThreads();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyThreads();
    const parsed = JSON.parse(raw) as Record<string, Message[]>;
    const restored = emptyThreads();
    for (const id of PERSONA_ORDER) {
      if (Array.isArray(parsed[id])) {
        restored[id] = parsed[id].map((m) => ({
          ...m,
          timestamp: new Date(m.timestamp),
        }));
      }
    }
    return restored;
  } catch {
    return emptyThreads();
  }
}

export function useChat() {
  const [threads, setThreads] = useState<Threads>(emptyThreads);
  const [activePersona, setActivePersona] = useState<PersonaType>("anshuman");
  const [loadingPersona, setLoadingPersona] = useState<PersonaType | null>(null);
  const [error, setError] = useState<string | null>(null);
  const hydratedRef = useRef(false);

  // Load from localStorage on mount
  useEffect(() => {
    setThreads(loadThreads());
    hydratedRef.current = true;
  }, []);

  // Persist on change
  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(threads));
    } catch {
      // storage full / disabled — silent
    }
  }, [threads]);

  const messages = threads[activePersona];
  const isLoading = loadingPersona === activePersona;

  const sendMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed) return;

      const targetPersona = activePersona;

      const userMessage: Message = {
        id: `${Date.now()}-u`,
        role: "user",
        content: trimmed,
        timestamp: new Date(),
      };

      setThreads((prev) => ({
        ...prev,
        [targetPersona]: [...prev[targetPersona], userMessage],
      }));
      setLoadingPersona(targetPersona);
      setError(null);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: trimmed, persona: targetPersona }),
        });

        const data = (await response.json()) as ChatApiResponse;

        if (!response.ok || !data.success) {
          const errMsg =
            (data as { error?: string }).error ||
            "Something went wrong. Please try again.";
          setError(errMsg);
          return;
        }

        const assistantMessage: Message = {
          id: `${Date.now()}-a`,
          role: "assistant",
          content: data.response,
          timestamp: new Date(),
          persona: targetPersona,
        };

        setThreads((prev) => ({
          ...prev,
          [targetPersona]: [...prev[targetPersona], assistantMessage],
        }));
      } catch (err) {
        console.error("Chat error:", err);
        setError(
          "Unable to reach the server. Please check your connection and try again."
        );
      } finally {
        setLoadingPersona((current) =>
          current === targetPersona ? null : current
        );
      }
    },
    [activePersona]
  );

  const switchPersona = useCallback((persona: PersonaType) => {
    setActivePersona(persona);
    setError(null);
    setThreads((prev) => ({ ...prev, [persona]: [] }));
  }, []);

  const clearActiveThread = useCallback(() => {
    setThreads((prev) => ({ ...prev, [activePersona]: [] }));
    setError(null);
  }, [activePersona]);

  const dismissError = useCallback(() => setError(null), []);

  return {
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
  };
}
