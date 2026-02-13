"use client";

import { cn } from "@/lib/utils";
import { type LucideIcon, HandHeart, Building2, Sparkles, FileText, Shield, Wallet, Calendar, Laptop, Heart, TrendingUp, Monitor, HeartPulse, DoorOpen, PenTool, HelpCircle } from "lucide-react";
import { useState } from "react";

interface SectionCardProps {
  title: string;
  description: string;
  icon: string;
  enabled: boolean;
  required: boolean;
  onToggle: (enabled: boolean) => void;
}

export function SectionCard({
  title,
  description,
  icon,
  enabled,
  required,
  onToggle,
}: SectionCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Get icon from lucide-react
  const iconMap: Record<string, LucideIcon> = {
    HandHeart, Building2, Sparkles, FileText, Shield, Wallet, Calendar,
    Laptop, Heart, TrendingUp, Monitor, HeartPulse, DoorOpen, PenTool, HelpCircle,
  };
  const Icon = iconMap[icon] || HelpCircle;

  const handleToggle = () => {
    if (!required) {
      onToggle(!enabled);
    }
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border-2 transition-all duration-300",
        enabled
          ? "border-brand-200 bg-brand-50"
          : "border-ink-200 bg-ink-50",
        isHovered && !required ? "shadow-md" : "shadow-sm"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          {/* Icon and text */}
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <div
              className={cn(
                "flex-shrink-0 p-2 rounded-lg transition-colors duration-300",
                enabled ? "bg-brand-100 text-brand-600" : "bg-ink-100 text-ink-600"
              )}
            >
              <Icon size={20} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3
                  className={cn(
                    "font-semibold transition-colors duration-300",
                    enabled ? "text-brand-900" : "text-ink-900"
                  )}
                >
                  {title}
                </h3>
                {required && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-brand-100 text-brand-700 flex-shrink-0">
                    Required
                  </span>
                )}
              </div>
              <p className="text-sm text-ink-600 line-clamp-2">
                {description}
              </p>
            </div>
          </div>

          {/* Toggle switch */}
          <div className="flex-shrink-0 mt-1">
            <button
              onClick={handleToggle}
              disabled={required}
              className={cn(
                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300",
                enabled ? "bg-brand-600" : "bg-ink-300",
                required ? "cursor-not-allowed opacity-70" : "cursor-pointer hover:opacity-90"
              )}
              aria-label={`Toggle ${title}`}
            >
              <span
                className={cn(
                  "inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition-transform duration-300",
                  enabled ? "translate-x-5" : "translate-x-0.5"
                )}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        className={cn(
          "h-1 transition-all duration-300",
          enabled ? "bg-brand-600" : "bg-ink-200"
        )}
      />
    </div>
  );
}
