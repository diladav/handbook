"use client";

import { cn } from "@/lib/utils";
import { FileText, Layout, File } from "lucide-react";

export type ExportFormat = "pdf" | "notion" | "gdocs";

interface ExportPickerProps {
  selected: ExportFormat;
  onSelect: (format: ExportFormat) => void;
}

const EXPORT_OPTIONS: Array<{
  id: ExportFormat;
  name: string;
  icon: React.ReactNode;
  description: string;
}> = [
  {
    id: "pdf",
    name: "PDF",
    icon: <FileText size={32} />,
    description: "Download as a formatted document",
  },
  {
    id: "notion",
    name: "Notion",
    icon: <Layout size={32} />,
    description: "Export to your Notion workspace",
  },
  {
    id: "gdocs",
    name: "Google Docs",
    icon: <File size={32} />,
    description: "Create a new Google Doc",
  },
];

export function ExportPicker({ selected, onSelect }: ExportPickerProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-ink-900">
        Export Format
      </label>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {EXPORT_OPTIONS.map((option) => {
          const isSelected = selected === option.id;

          return (
            <button
              key={option.id}
              onClick={() => onSelect(option.id)}
              className={cn(
                "group relative p-6 rounded-lg border-2 transition-all duration-300",
                "hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-2",
                isSelected
                  ? "border-brand-600 bg-brand-50"
                  : "border-ink-200 bg-white hover:border-brand-200"
              )}
            >
              <div className="flex flex-col items-center text-center gap-3">
                {/* Icon */}
                <div
                  className={cn(
                    "transition-colors duration-300",
                    isSelected ? "text-brand-600" : "text-ink-400 group-hover:text-brand-500"
                  )}
                >
                  {option.icon}
                </div>

                {/* Name */}
                <h4
                  className={cn(
                    "font-semibold text-base transition-colors duration-300",
                    isSelected ? "text-brand-900" : "text-ink-900"
                  )}
                >
                  {option.name}
                </h4>

                {/* Description */}
                <p className="text-sm text-ink-600">
                  {option.description}
                </p>

                {/* Selected indicator */}
                {isSelected && (
                  <div className="mt-2 flex justify-center">
                    <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-600">
                      <svg
                        className="w-4 h-4 text-white"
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
