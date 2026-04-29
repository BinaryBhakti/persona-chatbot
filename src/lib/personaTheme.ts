import { PersonaType } from "./types";

export interface PersonaTheme {
  initials: string;
  shortName: string;
  role: string;
  blurb: string;
  accent: string;        // primary accent (hex)
  accentSoft: string;    // tinted background
  accentInk: string;     // accessible text on accentSoft
  gradient: string;      // avatar gradient (CSS)
}

export const personaTheme: Record<PersonaType, PersonaTheme> = {
  anshuman: {
    initials: "An",
    shortName: "Anshuman",
    role: "Co-founder · Scaler Academy",
    blurb: "On scalability, fundamentals & the delta.",
    accent: "#C7472F",
    accentSoft: "#FBEDE9",
    accentInk: "#7A2618",
    gradient: "linear-gradient(135deg, #E26B53 0%, #B23A23 100%)",
  },
  kshitij: {
    initials: "Ks",
    shortName: "Kshitij",
    role: "CSO · InterviewBit",
    blurb: "On structure, discipline & sharp execution.",
    accent: "#3730A3",
    accentSoft: "#ECEBFA",
    accentInk: "#1E1B6B",
    gradient: "linear-gradient(135deg, #6660D9 0%, #2D277A 100%)",
  },
  abhimanyu: {
    initials: "Ab",
    shortName: "Abhimanyu",
    role: "Co-founder · Scaler & InterviewBit",
    blurb: "On systems, trade-offs & product thinking.",
    accent: "#0F766E",
    accentSoft: "#E6F4F2",
    accentInk: "#064E47",
    gradient: "linear-gradient(135deg, #2BA89C 0%, #0A554F 100%)",
  },
};
