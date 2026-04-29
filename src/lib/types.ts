export type PersonaType = "anshuman" | "kshitij" | "abhimanyu";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  persona?: PersonaType;
}

export interface ChatContextType {
  messages: Message[];
  activePersona: PersonaType;
  isLoading: boolean;
  error: string | null;
  sendMessage: (message: string) => Promise<void>;
  setActivePersona: (persona: PersonaType) => void;
  clearMessages: () => void;
}

export interface PersonaConfig {
  id: PersonaType;
  name: string;
  title: string;
  systemPrompt: string;
  suggestionQuestions: string[];
}

export interface ChatApiSuccess {
  success: true;
  response: string;
  persona: PersonaType;
  timestamp: string;
}

export interface ChatApiError {
  success: false;
  error: string;
  errorCode?: string;
}

export type ChatApiResponse = ChatApiSuccess | ChatApiError;
