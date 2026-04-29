"use client";

import { PersonaType } from "@/lib/types";
import { personas } from "@/lib/personas";
import { PERSONA_ORDER } from "@/lib/constants";

interface Props {
  activePersona: PersonaType;
  onSwitch: (persona: PersonaType) => void;
}

const accent: Record<PersonaType, string> = {
  anshuman: "bg-red-600 text-white border-red-600",
  kshitij: "bg-violet-600 text-white border-violet-600",
  abhimanyu: "bg-cyan-600 text-white border-cyan-600",
};

const inactive =
  "bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:border-gray-300";

export default function PersonaSwitcher({ activePersona, onSwitch }: Props) {
  const active = personas[activePersona];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-base sm:text-lg font-semibold text-gray-900">
            {active.name}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">{active.title}</p>
        </div>
        <span className="hidden sm:inline-flex items-center text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded-full bg-gray-100 text-gray-600">
          Active
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Choose persona">
        {PERSONA_ORDER.map((id) => {
          const p = personas[id];
          const isActive = id === activePersona;
          return (
            <button
              key={id}
              role="tab"
              aria-selected={isActive}
              onClick={() => onSwitch(id)}
              className={`min-h-[44px] px-2 sm:px-3 py-2 rounded-lg border text-xs sm:text-sm font-medium transition-colors ${
                isActive ? accent[id] : inactive
              }`}
            >
              <span className="block truncate">{p.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
