"use client";

import { cn } from "@/lib/utils";

interface Step {
  id: string;
  label: string;
}

interface ProgressStepsProps {
  steps: Step[];
  currentStep: string;
}

export function ProgressSteps({ steps, currentStep }: ProgressStepsProps) {
  const currentIndex = steps.findIndex((step) => step.id === currentStep);

  return (
    <div className="w-full">
      {/* Desktop view */}
      <div className="hidden sm:block">
        <div className="flex items-center justify-between px-2">
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center flex-1">
              {/* Step circle */}
              <div
                className={cn(
                  "flex items-center justify-center w-12 h-12 rounded-full font-semibold transition-all duration-300 mb-3",
                  index < currentIndex
                    ? "bg-brand-600 text-white"
                    : index === currentIndex
                      ? "bg-brand-600 text-white ring-4 ring-brand-200"
                      : "bg-ink-200 text-ink-600"
                )}
              >
                {index < currentIndex ? (
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  index + 1
                )}
              </div>

              {/* Label */}
              <p
                className={cn(
                  "text-center text-sm font-medium max-w-24",
                  index <= currentIndex ? "text-ink-900" : "text-ink-500"
                )}
              >
                {step.label}
              </p>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "absolute h-1 transition-all duration-300 mt-6 ml-12",
                    index < currentIndex
                      ? "bg-brand-600"
                      : "bg-ink-200"
                  )}
                  style={{
                    width: "calc((100% / " + steps.length + ") - 48px)",
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile view - show only current step */}
      <div className="block sm:hidden">
        <div className="flex flex-col items-center">
          <div className="bg-brand-600 text-white flex items-center justify-center w-12 h-12 rounded-full font-semibold mb-2 ring-4 ring-brand-200">
            {currentIndex + 1}
          </div>
          <p className="text-center text-sm font-medium text-ink-900 mb-2">
            {steps[currentIndex]?.label}
          </p>
          <p className="text-xs text-ink-500">
            Step {currentIndex + 1} of {steps.length}
          </p>
        </div>
      </div>
    </div>
  );
}
