import { PersonaType } from "./types";

export const SUGGESTION_CHIPS: Record<PersonaType, string[]> = {
  anshuman: [
    "Should I learn AI agents or go deep on backend?",
    "Why pay for Scaler when YouTube exists?",
    "How do I think about ownership in an AI-native team?",
    "I want to build a startup — where do I actually start?",
  ],
  kshitij: [
    "How should I structure my week to actually make progress?",
    "I keep procrastinating—how do I fix it?",
    "How do you decide what's worth learning next?",
    "Can you review the way I'm thinking about this problem?",
  ],
  abhimanyu: [
    "Is a Master's degree still worth it in 2026?",
    "How do I become an 'AI-native' engineer?",
    "What is KCS and how do I build it?",
    "How do I align my career map with a longer compass?",
  ],
};

export const PERSONA_TITLES: Record<PersonaType, string> = {
  anshuman: "Co-founder, Scaler Academy",
  kshitij: "Chief Strategy Officer, InterviewBit",
  abhimanyu: "Co-founder, Scaler Academy",
};

export const PERSONA_PLACEHOLDERS: Record<PersonaType, string> = {
  anshuman: "Ask Anshuman about ownership, AI-native systems, or first principles...",
  kshitij: "Ask Kshitij about Design Patterns, LLD, or system constraints...",
  abhimanyu: "Ask Abhimanyu about KCS, life outcomes, or compass-and-map thinking...",
};

export const PERSONA_ORDER: PersonaType[] = ["anshuman", "kshitij", "abhimanyu"];
