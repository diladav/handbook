"use client";

import { cn } from "@/lib/utils";

export type ToneOfVoice = "professional" | "friendly" | "casual" | "bold" | "warm";

interface TonePickerProps {
  selected: ToneOfVoice;
  onSelect: (tone: ToneOfVoice) => void;
}

const TONE_OPTIONS: Array<{
  id: ToneOfVoice;
  name: string;
  emoji: string;
  description: string;
}> = [
  {
    id: "professional",
    name: "Professional",
    emoji: "💼",
    description: "Formal and business-like",
  },
  {
    id: "friendly",
    name: "Friendly",
    emoji: "😊",
    description: "Warm and approachable",
  },
  {
    id: "casual",
    name: "Casual",
    emoji: "👋",
    description: "Relaxed and conversational",
  },
  {
    id: "bold",
    name: "Bold",
    emoji: "⚡",
    description: "Strong and confident",
  },
  {
    id: "warm",
    name: "Warm",
    emoji: "🔥",
    description: "Personal and caring",
  },
];

export function TonePicker({ selected, onSelect }: TonePickerProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-ink-900">
        Tone of Voice
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {TONE_OPTIONS.map((tone) => {
          const isSelected = selected === tone.id;

          return (
            <button
              key={tone.id}
              onClick={() => onSelect(tone.id)}
              className={cn(
                "group relative p-4 rounded-lg border-2 transition-all duration-300",
                "hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-2",
                isSelected
                  ? "border-brand-600 bg-brand-50"
                  : "border-ink-200 bg-white hover:border-brand-200"
              )}
            >
              <div className="flex flex-col items-center text-center gap-2">
                {/* Emoji */}
                <span className="text-3xl">{tone.emoji}</span>

                {/* Name */}
                <h4
                  className={cn(
                    "font-semibold text-sm transition-colors duration-300",
                    isSelected ? "text-brand-900" : "text-ink-900"
                  )}
                >
                  {tone.name}
                </h4>

                {/* Description */}
                <p className="text-xs text-ink-600 leading-tight">
                  {tone.description}
                </p>

                {/* Selected indicator */}
                {isSelected && (
                  <div className="mt-2 flex justify-center">
                    <svg
                      className="w-5 h-5 text-brand-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
