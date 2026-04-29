"use client";

import { PersonaType } from "@/lib/types";
import { personaTheme } from "@/lib/personaTheme";

interface Props {
  persona: PersonaType;
  size?: "sm" | "md" | "lg";
  ring?: boolean;
}

const sizeMap = {
  sm: "h-8 w-8 text-[11px]",
  md: "h-10 w-10 text-[13px]",
  lg: "h-12 w-12 text-[15px]",
};

export default function PersonaAvatar({ persona, size = "md", ring }: Props) {
  const t = personaTheme[persona];
  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white shadow-sm ${sizeMap[size]} ${
        ring ? "ring-2 ring-white" : ""
      }`}
      style={{ backgroundImage: t.gradient }}
      aria-hidden
    >
      <span className="tracking-tight">{t.initials}</span>
    </div>
  );
}
