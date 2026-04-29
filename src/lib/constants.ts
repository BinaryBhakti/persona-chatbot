import { PersonaType } from "./types";

export const SUGGESTION_CHIPS: Record<PersonaType, string[]> = {
  anshuman: [
    "How should I think about scalability from day one?",
    "Can you explain Big-O complexity in simple terms?",
    "What separates great engineers from good ones?",
    "How do I stop being stuck in tutorial hell?",
  ],
  kshitij: [
    "How should I structure my week to actually make progress?",
    "I keep procrastinating—how do I fix it?",
    "How do you decide what's worth learning next?",
    "Can you review the way I'm thinking about this problem?",
  ],
  abhimanyu: [
    "How do I design a system that scales to millions of users?",
    "Should I start with a Monolith or Microservices?",
    "What makes a good technical co-founder?",
    "How do I balance speed and scalability?",
  ],
};

export const PERSONA_TITLES: Record<PersonaType, string> = {
  anshuman: "Co-founder, Scaler Academy",
  kshitij: "Chief Strategy Officer, InterviewBit",
  abhimanyu: "Co-founder, Scaler Academy",
};

export const PERSONA_PLACEHOLDERS: Record<PersonaType, string> = {
  anshuman: "Ask Anshuman about scalability, fundamentals, or career growth...",
  kshitij: "Ask Kshitij about Design Patterns, LLD, or system constraints...",
  abhimanyu: "Ask Abhimanyu about system design, trade-offs, or product engineering...",
};

export const PERSONA_ORDER: PersonaType[] = ["anshuman", "kshitij", "abhimanyu"];
