"use client";

import { useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Loader2,
  Plus,
  X,
} from "lucide-react";
import { useHandbookStore } from "@/store/handbook-store";
import { ProgressSteps } from "@/components/ui/progress-steps";
import { SectionCard } from "@/components/ui/section-card";
import { TonePicker } from "@/components/ui/tone-picker";
import { ExportPicker } from "@/components/ui/export-picker";
import type {
  Industry,
  CompanySize,
  WorkModel,
  ToneOfVoice,
  ExportFormat,
} from "@/types";
import { cn } from "@/lib/utils";

const WIZARD_STEPS = [
  { id: "company", label: "Company" },
  { id: "culture", label: "Culture" },
  { id: "sections", label: "Sections" },
  { id: "employment", label: "Employment" },
  { id: "benefits", label: "Benefits" },
  { id: "custom", label: "Custom" },
  { id: "preview", label: "Preview" },
];

const INDUSTRY_OPTIONS: { value: Industry; label: string }[] = [
  { value: "technology", label: "Technology" },
  { value: "healthcare", label: "Healthcare" },
  { value: "finance", label: "Finance" },
  { value: "education", label: "Education" },
  { value: "retail", label: "Retail" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "consulting", label: "Consulting" },
  { value: "nonprofit", label: "Non-profit" },
  { value: "legal", label: "Legal" },
  { value: "creative", label: "Creative" },
  { value: "hospitality", label: "Hospitality" },
  { value: "other", label: "Other" },
];

const COMPANY_SIZES: { value: CompanySize; label: string; desc: string }[] = [
  { value: "1-10", label: "1-10", desc: "Startup" },
  { value: "11-50", label: "11-50", desc: "Small" },
  { value: "51-200", label: "51-200", desc: "Growing" },
  { value: "201-500", label: "201-500", desc: "Mid-size" },
  { value: "500+", label: "500+", desc: "Enterprise" },
];

const DRESS_CODE_OPTIONS = [
  "Business",
  "Business casual",
  "Smart casual",
  "Casual",
  "Flexible",
];

// ==================== Step Components ====================

function CompanyStep() {
  const { config, updateCompany } = useHandbookStore();
  const { company } = config;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-ink-900 mb-2">Company Basics</h2>
        <p className="text-ink-600">
          Tell us about your organization to personalize your handbook.
        </p>
      </div>

      {/* Company Name */}
      <div>
        <label className="input-label">
          Company Name <span className="text-brand-600">*</span>
        </label>
        <input
          type="text"
          className="input-field"
          placeholder="Acme Corp"
          value={company.name}
          onChange={(e) => updateCompany({ name: e.target.value })}
        />
      </div>

      {/* Industry */}
      <div>
        <label className="input-label">Industry</label>
        <select
          className="input-field"
          value={company.industry}
          onChange={(e) =>
            updateCompany({ industry: e.target.value as Industry })
          }
        >
          {INDUSTRY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Company Size */}
      <div>
        <label className="input-label block mb-4">Company Size</label>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {COMPANY_SIZES.map((size) => (
            <button
              key={size.value}
              onClick={() => updateCompany({ size: size.value })}
              className={cn(
                "p-3 rounded-lg border-2 transition-all duration-300 text-center",
                company.size === size.value
                  ? "border-brand-600 bg-brand-50"
                  : "border-ink-200 bg-white hover:border-brand-300"
              )}
            >
              <div className="font-semibold text-ink-900">{size.label}</div>
              <div className="text-xs text-ink-500">{size.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Founded Year */}
      <div>
        <label className="input-label">Founded Year</label>
        <input
          type="text"
          className="input-field"
          placeholder="2020"
          value={company.founded}
          onChange={(e) => updateCompany({ founded: e.target.value })}
        />
      </div>

      {/* Headquarters Location */}
      <div>
        <label className="input-label">Headquarters Location</label>
        <input
          type="text"
          className="input-field"
          placeholder="San Francisco, CA"
          value={company.location}
          onChange={(e) => updateCompany({ location: e.target.value })}
        />
      </div>

      {/* Website */}
      <div>
        <label className="input-label">Website</label>
        <input
          type="url"
          className="input-field"
          placeholder="https://example.com"
          value={company.website}
          onChange={(e) => updateCompany({ website: e.target.value })}
        />
      </div>
    </div>
  );
}

function CultureStep() {
  const { config, updateCulture } = useHandbookStore();
  const { culture } = config;
  const [valueInput, setValueInput] = useState("");

  const addValue = useCallback(() => {
    if (valueInput.trim()) {
      updateCulture({
        values: [...culture.values, valueInput.trim()],
      });
      setValueInput("");
    }
  }, [valueInput, culture.values, updateCulture]);

  const removeValue = useCallback(
    (index: number) => {
      updateCulture({
        values: culture.values.filter((_, i) => i !== index),
      });
    },
    [culture.values, updateCulture]
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-ink-900 mb-2">
          Culture & Values
        </h2>
        <p className="text-ink-600">
          Share your company&apos;s mission, vision, and core values.
        </p>
      </div>

      {/* Mission Statement */}
      <div>
        <label className="input-label">
          Mission Statement <span className="text-brand-600">*</span>
        </label>
        <textarea
          className="input-field min-h-24"
          placeholder="What is your company's primary purpose?"
          value={culture.mission}
          onChange={(e) => updateCulture({ mission: e.target.value })}
        />
      </div>

      {/* Vision */}
      <div>
        <label className="input-label">
          Vision <span className="text-brand-600">*</span>
        </label>
        <textarea
          className="input-field min-h-24"
          placeholder="What does the future look like for your company?"
          value={culture.vision}
          onChange={(e) => updateCulture({ vision: e.target.value })}
        />
      </div>

      {/* Core Values */}
      <div>
        <label className="input-label">Core Values</label>
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="text"
              className="input-field flex-1"
              placeholder="Type a value and press Enter"
              value={valueInput}
              onChange={(e) => setValueInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addValue();
                }
              }}
            />
            <button
              onClick={addValue}
              className="btn-primary flex items-center gap-2 px-4"
            >
              <Plus size={18} />
            </button>
          </div>

          {/* Value chips */}
          {culture.values.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {culture.values.map((value, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-brand-100 text-brand-700 text-sm font-medium"
                >
                  {value}
                  <button
                    onClick={() => removeValue(idx)}
                    className="hover:text-brand-900"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* CEO/Founder Name */}
      <div>
        <label className="input-label">CEO / Founder Name</label>
        <input
          type="text"
          className="input-field"
          placeholder="John Doe"
          value={culture.ceoName}
          onChange={(e) => updateCulture({ ceoName: e.target.value })}
        />
      </div>

      {/* Welcome Message */}
      <div>
        <label className="input-label">Welcome Message (Optional)</label>
        <textarea
          className="input-field min-h-24"
          placeholder="A personal message from leadership to new employees..."
          value={culture.welcomeMessage}
          onChange={(e) => updateCulture({ welcomeMessage: e.target.value })}
        />
      </div>

      {/* Tone of Voice */}
      <div>
        <TonePicker
          selected={culture.toneOfVoice}
          onSelect={(tone) => updateCulture({ toneOfVoice: tone })}
        />
      </div>
    </div>
  );
}

function SectionsStep() {
  const { config, toggleSection } = useHandbookStore();
  const enabledCount = config.sections.filter((s) => s.enabled).length;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-ink-900 mb-2">
          Choose Sections
        </h2>
        <p className="text-ink-600">
          Select which sections to include in your handbook.{" "}
          <span className="font-semibold">
            {enabledCount} of {config.sections.length}
          </span>{" "}
          sections enabled.
        </p>
      </div>

      <div className="grid gap-4">
        {config.sections.map((section) => (
          <SectionCard
            key={section.id}
            title={section.title}
            description={section.description}
            icon={section.icon}
            enabled={section.enabled}
            required={section.required}
            onToggle={() => toggleSection(section.id)}
          />
        ))}
      </div>
    </div>
  );
}

function EmploymentStep() {
  const { config, updateEmployment } = useHandbookStore();
  const { employment } = config;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-ink-900 mb-2">
          Employment Details
        </h2>
        <p className="text-ink-600">
          Define work arrangements and employment policies.
        </p>
      </div>

      {/* Work Model */}
      <div>
        <label className="input-label block mb-4">Work Model</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(["onsite", "remote", "hybrid"] as WorkModel[]).map((model) => (
            <button
              key={model}
              onClick={() => updateEmployment({ workModel: model })}
              className={cn(
                "p-4 rounded-lg border-2 transition-all duration-300 text-center",
                employment.workModel === model
                  ? "border-brand-600 bg-brand-50"
                  : "border-ink-200 bg-white hover:border-brand-300"
              )}
            >
              <div className="font-semibold text-ink-900 capitalize">
                {model}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Work Schedule */}
      <div>
        <label className="input-label">Work Schedule</label>
        <input
          type="text"
          className="input-field"
          placeholder="Monday-Friday, 9am-5pm"
          value={employment.workSchedule}
          onChange={(e) => updateEmployment({ workSchedule: e.target.value })}
        />
      </div>

      {/* Dress Code */}
      <div>
        <label className="input-label">Dress Code</label>
        <select
          className="input-field"
          value={employment.dressCode}
          onChange={(e) => updateEmployment({ dressCode: e.target.value })}
        >
          {DRESS_CODE_OPTIONS.map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </select>
      </div>

      {/* Probation Period */}
      <div>
        <label className="input-label">Probation Period</label>
        <input
          type="text"
          className="input-field"
          placeholder="90 days"
          value={employment.probationPeriod}
          onChange={(e) =>
            updateEmployment({ probationPeriod: e.target.value })
          }
        />
      </div>

      {/* Notice Period */}
      <div>
        <label className="input-label">Notice Period</label>
        <input
          type="text"
          className="input-field"
          placeholder="2 weeks"
          value={employment.noticePeriod}
          onChange={(e) => updateEmployment({ noticePeriod: e.target.value })}
        />
      </div>

      {/* Overtime Policy */}
      <div>
        <label className="input-label">Overtime Policy</label>
        <textarea
          className="input-field min-h-24"
          placeholder="Describe your overtime compensation policy..."
          value={employment.overtimePolicy}
          onChange={(e) =>
            updateEmployment({ overtimePolicy: e.target.value })
          }
        />
      </div>
    </div>
  );
}

function BenefitsStep() {
  const { config, updateBenefits } = useHandbookStore();
  const { benefits } = config;

  const benefitToggles = [
    {
      key: "healthInsurance" as const,
      label: "Health Insurance",
      icon: "🏥",
    },
    { key: "dentalVision" as const, label: "Dental & Vision", icon: "👁️" },
    {
      key: "retirement401k" as const,
      label: "401(k) / Retirement",
      icon: "💰",
    },
    {
      key: "remoteStipend" as const,
      label: "Remote Work Stipend",
      icon: "🏠",
    },
    { key: "learningBudget" as const, label: "Learning Budget", icon: "📚" },
    { key: "gymMembership" as const, label: "Gym Membership", icon: "💪" },
    { key: "stockOptions" as const, label: "Stock Options", icon: "📈" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-ink-900 mb-2">
          Benefits & Perks
        </h2>
        <p className="text-ink-600">
          Choose which benefits your company offers.
        </p>
      </div>

      {/* Benefit Toggles */}
      <div className="space-y-3">
        <label className="input-label block">Benefits</label>
        <div className="grid gap-3">
          {benefitToggles.map((benefit) => (
            <button
              key={benefit.key}
              onClick={() =>
                updateBenefits({
                  [benefit.key]: !benefits[benefit.key],
                })
              }
              className={cn(
                "p-4 rounded-lg border-2 transition-all duration-300 flex items-center justify-between",
                benefits[benefit.key]
                  ? "border-brand-600 bg-brand-50"
                  : "border-ink-200 bg-white hover:border-brand-300"
              )}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{benefit.icon}</span>
                <span className="font-semibold text-ink-900">
                  {benefit.label}
                </span>
              </div>
              <div
                className={cn(
                  "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                  benefits[benefit.key] ? "bg-brand-600" : "bg-ink-300"
                )}
              >
                <span
                  className={cn(
                    "inline-block h-5 w-5 rounded-full bg-white shadow-lg transition-transform",
                    benefits[benefit.key]
                      ? "translate-x-5"
                      : "translate-x-0.5"
                  )}
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* PTO Policy */}
      <div>
        <label className="input-label">PTO Policy</label>
        <input
          type="text"
          className="input-field"
          placeholder="e.g., Unlimited or 20 days"
          value={benefits.paidTimeOff}
          onChange={(e) => updateBenefits({ paidTimeOff: e.target.value })}
        />
      </div>

      {/* Sick Leave */}
      <div>
        <label className="input-label">Sick Leave</label>
        <input
          type="text"
          className="input-field"
          placeholder="e.g., 10 days"
          value={benefits.sickLeave}
          onChange={(e) => updateBenefits({ sickLeave: e.target.value })}
        />
      </div>

      {/* Parental Leave */}
      <div>
        <label className="input-label">Parental Leave</label>
        <input
          type="text"
          className="input-field"
          placeholder="e.g., 12 weeks"
          value={benefits.parentalLeave}
          onChange={(e) => updateBenefits({ parentalLeave: e.target.value })}
        />
      </div>

      {/* Custom Benefits */}
      <div>
        <label className="input-label">Custom Benefits</label>
        <textarea
          className="input-field min-h-24"
          placeholder="List any additional benefits or perks your company offers..."
          value={benefits.customBenefits}
          onChange={(e) => updateBenefits({ customBenefits: e.target.value })}
        />
      </div>
    </div>
  );
}

function CustomStep() {
  const { config, updateCustomContent, setExportFormat } = useHandbookStore();
  const { customContent, exportFormat } = config;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-ink-900 mb-2">Custom Content</h2>
        <p className="text-ink-600">
          Add company-specific policies and legal requirements.
        </p>
      </div>

      {/* Additional Policies */}
      <div>
        <label className="input-label">Additional Policies</label>
        <textarea
          className="input-field min-h-24"
          placeholder="Add any company-specific policies not covered above..."
          value={customContent.additionalPolicies}
          onChange={(e) =>
            updateCustomContent({ additionalPolicies: e.target.value })
          }
        />
      </div>

      {/* Proprietary Information */}
      <div>
        <label className="input-label">Proprietary Information</label>
        <textarea
          className="input-field min-h-24"
          placeholder="Include information about trade secrets, IP agreements, confidentiality..."
          value={customContent.proprietaryInfo}
          onChange={(e) =>
            updateCustomContent({ proprietaryInfo: e.target.value })
          }
        />
      </div>

      {/* Legal Disclaimer */}
      <div>
        <label className="input-label">Legal Disclaimer</label>
        <textarea
          className="input-field min-h-24"
          placeholder="Add any legal disclaimers or important notices..."
          value={customContent.legalDisclaimer}
          onChange={(e) =>
            updateCustomContent({ legalDisclaimer: e.target.value })
          }
        />
      </div>

      {/* State-Specific Requirements */}
      <div>
        <label className="input-label">State-Specific Requirements</label>
        <textarea
          className="input-field min-h-24"
          placeholder="Add state or region-specific legal requirements..."
          value={customContent.stateSpecific}
          onChange={(e) =>
            updateCustomContent({ stateSpecific: e.target.value })
          }
        />
      </div>

      {/* Export Format Picker */}
      <div className="pt-4">
        <ExportPicker
          selected={exportFormat}
          onSelect={(format) => setExportFormat(format)}
        />
      </div>
    </div>
  );
}

function PreviewStep() {
  const { config, generatedHandbook, isGenerating, setIsGenerating, setGeneratedHandbook } =
    useHandbookStore();
  const router = useRouter();

  const enabledSections = config.sections.filter((s) => s.enabled);

  const handleGenerateHandbook = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });

      if (!response.ok) throw new Error("Failed to generate handbook");

      const handbook = await response.json();
      setGeneratedHandbook(handbook);
      router.push("/checkout");
    } catch (error) {
      console.error("Failed to generate handbook:", error);
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-ink-900 mb-2">
          Review & Generate
        </h2>
        <p className="text-ink-600">
          Review your handbook configuration and generate the document.
        </p>
      </div>

      {/* Configuration Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Company Summary */}
        <div className="card p-6">
          <h3 className="font-semibold text-ink-900 mb-4">Company Info</h3>
          <div className="space-y-2 text-sm">
            <p>
              <span className="text-ink-600">Name:</span>
              <span className="font-medium text-ink-900 ml-2">
                {config.company.name || "Not provided"}
              </span>
            </p>
            <p>
              <span className="text-ink-600">Industry:</span>
              <span className="font-medium text-ink-900 ml-2">
                {config.company.industry}
              </span>
            </p>
            <p>
              <span className="text-ink-600">Size:</span>
              <span className="font-medium text-ink-900 ml-2">
                {config.company.size}
              </span>
            </p>
          </div>
        </div>

        {/* Culture Summary */}
        <div className="card p-6">
          <h3 className="font-semibold text-ink-900 mb-4">Culture</h3>
          <div className="space-y-2 text-sm">
            <p>
              <span className="text-ink-600">Tone:</span>
              <span className="font-medium text-ink-900 ml-2 capitalize">
                {config.culture.toneOfVoice}
              </span>
            </p>
            <p>
              <span className="text-ink-600">Values:</span>
              <span className="font-medium text-ink-900 ml-2">
                {config.culture.values.length} defined
              </span>
            </p>
            <p>
              <span className="text-ink-600">Export:</span>
              <span className="font-medium text-ink-900 ml-2 uppercase">
                {config.exportFormat}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Sections Preview */}
      <div className="card p-6">
        <h3 className="font-semibold text-ink-900 mb-4">
          Handbook Sections ({enabledSections.length})
        </h3>
        <div className="space-y-2">
          {enabledSections.map((section) => (
            <div
              key={section.id}
              className="flex items-start gap-3 pb-2 border-b border-ink-200 last:border-b-0"
            >
              <span className="text-brand-600 font-semibold">•</span>
              <span className="text-ink-900 font-medium">{section.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      <div className="flex gap-3">
        <button
          onClick={handleGenerateHandbook}
          disabled={isGenerating || !config.company.name}
          className={cn(
            "btn-primary flex-1 flex items-center justify-center gap-2 py-3 text-lg font-semibold",
            isGenerating && "opacity-75 cursor-not-allowed"
          )}
        >
          {isGenerating ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Generating...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generate Handbook
            </>
          )}
        </button>
      </div>

      {generatedHandbook && (
        <div className="card p-6 bg-brand-50 border-brand-200">
          <p className="text-green-700 font-medium">
            ✓ Handbook generated successfully!
          </p>
        </div>
      )}
    </div>
  );
}

// ==================== Main Builder Component ====================

export default function BuilderPage() {
  const {
    currentStep,
    setCurrentStep,
    config,
  } = useHandbookStore();
  const router = useRouter();

  const currentStepIndex = WIZARD_STEPS.findIndex(
    (s) => s.id === currentStep
  );

  const isValidStep = useCallback((): boolean => {
    if (currentStep === "company") {
      return config.company.name.trim() !== "";
    }
    if (currentStep === "culture") {
      return config.culture.mission.trim() !== "" && config.culture.vision.trim() !== "";
    }
    return true;
  }, [currentStep, config]);

  const handleNext = useCallback(() => {
    if (!isValidStep()) return;

    if (currentStepIndex < WIZARD_STEPS.length - 1) {
      setCurrentStep(WIZARD_STEPS[currentStepIndex + 1].id as any);
    }
  }, [currentStepIndex, isValidStep, setCurrentStep]);

  const handleBack = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStep(WIZARD_STEPS[currentStepIndex - 1].id as any);
    }
  }, [currentStepIndex, setCurrentStep]);

  const handleStepClick = useCallback(
    (stepId: string) => {
      const stepIndex = WIZARD_STEPS.findIndex((s) => s.id === stepId);
      if (stepIndex <= currentStepIndex) {
        setCurrentStep(stepId as any);
      }
    },
    [currentStepIndex, setCurrentStep]
  );

  const renderStep = () => {
    switch (currentStep) {
      case "company":
        return <CompanyStep />;
      case "culture":
        return <CultureStep />;
      case "sections":
        return <SectionsStep />;
      case "employment":
        return <EmploymentStep />;
      case "benefits":
        return <BenefitsStep />;
      case "custom":
        return <CustomStep />;
      case "preview":
        return <PreviewStep />;
      default:
        return null;
    }
  };

  const canGoBack = currentStepIndex > 0;
  const canGoForward = currentStepIndex < WIZARD_STEPS.length - 1 && isValidStep();
  const isLastStep = currentStepIndex === WIZARD_STEPS.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-ink-50">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-ink-200 z-40">
        <motion.div
          className="h-full bg-gradient-to-r from-brand-600 to-brand-400"
          initial={{ width: "0%" }}
          animate={{
            width: `${((currentStepIndex + 1) / WIZARD_STEPS.length) * 100}%`,
          }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-10">
        {/* Sidebar Progress (Desktop) */}
        <div className="hidden lg:block w-72 flex-shrink-0">
          <div className="sticky top-20">
            <div className="card p-6">
              <h3 className="text-sm font-semibold text-ink-900 mb-6 uppercase tracking-wide">
                Progress
              </h3>
              <div className="space-y-2">
                {WIZARD_STEPS.map((step, index) => (
                  <button
                    key={step.id}
                    onClick={() => handleStepClick(step.id)}
                    disabled={index > currentStepIndex}
                    className={cn(
                      "w-full text-left px-4 py-3 rounded-lg transition-all duration-300 text-sm font-medium",
                      index < currentStepIndex
                        ? "bg-brand-50 text-brand-900 hover:bg-brand-100"
                        : index === currentStepIndex
                          ? "bg-brand-600 text-white ring-2 ring-brand-400"
                          : "bg-ink-100 text-ink-500 cursor-not-allowed opacity-50"
                    )}
                  >
                    {step.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Progress (Top) */}
        <div className="lg:hidden mb-6">
          <ProgressSteps steps={WIZARD_STEPS} currentStep={currentStep} />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <div className="card p-8 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {renderStep()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="mt-8 flex gap-4 justify-between">
            <button
              onClick={handleBack}
              disabled={!canGoBack}
              className={cn(
                "btn-secondary flex items-center gap-2 px-6 py-3 font-semibold transition-all duration-300",
                canGoBack
                  ? "opacity-100 cursor-pointer hover:opacity-90"
                  : "opacity-50 cursor-not-allowed"
              )}
            >
              <ChevronLeft size={20} />
              Back
            </button>

            <button
              onClick={handleNext}
              disabled={!canGoForward && !isLastStep}
              className={cn(
                "btn-primary flex items-center gap-2 px-6 py-3 font-semibold transition-all duration-300",
                canGoForward || isLastStep
                  ? "opacity-100 cursor-pointer hover:opacity-90"
                  : "opacity-50 cursor-not-allowed"
              )}
            >
              {isLastStep ? "Complete Setup" : "Continue"}
              {!isLastStep && <ChevronRight size={20} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
