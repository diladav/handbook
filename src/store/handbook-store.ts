"use client";

import { create } from "zustand";
import type {
  HandbookConfig,
  HandbookSection,
  GeneratedHandbook,
  WizardStep,
  ExportFormat,
} from "@/types";

const DEFAULT_SECTIONS: HandbookSection[] = [
  {
    id: "welcome",
    title: "Welcome & CEO Letter",
    description:
      "A warm introduction from leadership setting the tone for the handbook",
    icon: "HandHeart",
    required: true,
    enabled: true,
  },
  {
    id: "company-overview",
    title: "Company Overview",
    description: "History, mission, vision, and organizational structure",
    icon: "Building2",
    required: true,
    enabled: true,
  },
  {
    id: "culture-values",
    title: "Culture & Values",
    description: "Core values, cultural principles, and what makes you unique",
    icon: "Sparkles",
    required: false,
    enabled: true,
  },
  {
    id: "employment-policies",
    title: "Employment Policies",
    description:
      "Equal opportunity, at-will statement, classifications, and hiring",
    icon: "FileText",
    required: true,
    enabled: true,
  },
  {
    id: "code-of-conduct",
    title: "Code of Conduct",
    description:
      "Workplace behavior expectations, ethics, and professional standards",
    icon: "Shield",
    required: true,
    enabled: true,
  },
  {
    id: "compensation",
    title: "Compensation & Benefits",
    description:
      "Pay structure, health insurance, retirement, and perks",
    icon: "Wallet",
    required: true,
    enabled: true,
  },
  {
    id: "time-off",
    title: "Time Off & Leave",
    description: "PTO, sick leave, holidays, parental leave, and FMLA",
    icon: "Calendar",
    required: true,
    enabled: true,
  },
  {
    id: "work-arrangements",
    title: "Work Arrangements",
    description: "Remote work, hybrid policies, flexible schedules, and hours",
    icon: "Laptop",
    required: false,
    enabled: true,
  },
  {
    id: "anti-harassment",
    title: "Anti-Harassment & DEI",
    description:
      "Anti-discrimination, harassment prevention, and diversity initiatives",
    icon: "Heart",
    required: true,
    enabled: true,
  },
  {
    id: "performance",
    title: "Performance & Growth",
    description: "Reviews, career development, promotions, and training",
    icon: "TrendingUp",
    required: false,
    enabled: true,
  },
  {
    id: "technology",
    title: "Technology & Data",
    description:
      "IT policies, acceptable use, data privacy, and social media guidelines",
    icon: "Monitor",
    required: false,
    enabled: true,
  },
  {
    id: "safety",
    title: "Health & Safety",
    description:
      "Workplace safety, emergency procedures, and wellness programs",
    icon: "HeartPulse",
    required: false,
    enabled: true,
  },
  {
    id: "offboarding",
    title: "Separation & Offboarding",
    description:
      "Resignation process, exit interviews, and final pay procedures",
    icon: "DoorOpen",
    required: false,
    enabled: false,
  },
  {
    id: "acknowledgment",
    title: "Acknowledgment & Signature",
    description: "Employee receipt confirmation and signature page",
    icon: "PenTool",
    required: false,
    enabled: true,
  },
];

interface HandbookStore {
  // Wizard state
  currentStep: WizardStep;
  setCurrentStep: (step: WizardStep) => void;

  // Config
  config: HandbookConfig;
  updateCompany: (data: Partial<HandbookConfig["company"]>) => void;
  updateCulture: (data: Partial<HandbookConfig["culture"]>) => void;
  updateEmployment: (data: Partial<HandbookConfig["employment"]>) => void;
  updateBenefits: (data: Partial<HandbookConfig["benefits"]>) => void;
  updateCustomContent: (data: Partial<HandbookConfig["customContent"]>) => void;
  toggleSection: (sectionId: string) => void;
  setExportFormat: (format: ExportFormat) => void;

  // Generated content
  generatedHandbook: GeneratedHandbook | null;
  setGeneratedHandbook: (handbook: GeneratedHandbook) => void;

  // UI state
  isGenerating: boolean;
  setIsGenerating: (val: boolean) => void;
  isPaid: boolean;
  setIsPaid: (val: boolean) => void;
}

export const useHandbookStore = create<HandbookStore>((set) => ({
  currentStep: "company",
  setCurrentStep: (step) => set({ currentStep: step }),

  config: {
    company: {
      name: "",
      industry: "technology",
      size: "11-50",
      founded: "",
      location: "",
      website: "",
    },
    culture: {
      mission: "",
      vision: "",
      values: [],
      toneOfVoice: "professional",
      ceoName: "",
      welcomeMessage: "",
    },
    employment: {
      workModel: "hybrid",
      workSchedule: "Monday-Friday, 9am-5pm",
      dressCode: "Business casual",
      probationPeriod: "90 days",
      noticePeriod: "2 weeks",
      overtimePolicy: "",
    },
    benefits: {
      healthInsurance: true,
      dentalVision: true,
      retirement401k: true,
      paidTimeOff: "Unlimited",
      sickLeave: "10 days",
      parentalLeave: "12 weeks",
      remoteStipend: false,
      learningBudget: false,
      gymMembership: false,
      stockOptions: false,
      customBenefits: "",
    },
    sections: DEFAULT_SECTIONS,
    customContent: {
      additionalPolicies: "",
      proprietaryInfo: "",
      legalDisclaimer: "",
      stateSpecific: "",
    },
    exportFormat: "pdf",
  },

  updateCompany: (data) =>
    set((state) => ({
      config: {
        ...state.config,
        company: { ...state.config.company, ...data },
      },
    })),

  updateCulture: (data) =>
    set((state) => ({
      config: {
        ...state.config,
        culture: { ...state.config.culture, ...data },
      },
    })),

  updateEmployment: (data) =>
    set((state) => ({
      config: {
        ...state.config,
        employment: { ...state.config.employment, ...data },
      },
    })),

  updateBenefits: (data) =>
    set((state) => ({
      config: {
        ...state.config,
        benefits: { ...state.config.benefits, ...data },
      },
    })),

  updateCustomContent: (data) =>
    set((state) => ({
      config: {
        ...state.config,
        customContent: { ...state.config.customContent, ...data },
      },
    })),

  toggleSection: (sectionId) =>
    set((state) => ({
      config: {
        ...state.config,
        sections: state.config.sections.map((s) =>
          s.id === sectionId && !s.required
            ? { ...s, enabled: !s.enabled }
            : s
        ),
      },
    })),

  setExportFormat: (format) =>
    set((state) => ({
      config: { ...state.config, exportFormat: format },
    })),

  generatedHandbook: null,
  setGeneratedHandbook: (handbook) => set({ generatedHandbook: handbook }),

  isGenerating: false,
  setIsGenerating: (val) => set({ isGenerating: val }),

  isPaid: false,
  setIsPaid: (val) => set({ isPaid: val }),
}));
