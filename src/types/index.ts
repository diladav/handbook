export type ToneOfVoice =
  | "professional"
  | "friendly"
  | "casual"
  | "bold"
  | "warm";

export type CompanySize =
  | "1-10"
  | "11-50"
  | "51-200"
  | "201-500"
  | "500+";

export type Industry =
  | "technology"
  | "healthcare"
  | "finance"
  | "education"
  | "retail"
  | "manufacturing"
  | "consulting"
  | "nonprofit"
  | "legal"
  | "creative"
  | "hospitality"
  | "other";

export type WorkModel = "onsite" | "remote" | "hybrid";

export type ExportFormat = "pdf" | "notion" | "gdocs";

export interface HandbookSection {
  id: string;
  title: string;
  description: string;
  icon: string;
  required: boolean;
  enabled: boolean;
  content?: string;
  subsections?: string[];
}

export interface CompanyInfo {
  name: string;
  industry: Industry;
  size: CompanySize;
  founded: string;
  location: string;
  website: string;
}

export interface CultureInfo {
  mission: string;
  vision: string;
  values: string[];
  toneOfVoice: ToneOfVoice;
  ceoName: string;
  welcomeMessage: string;
}

export interface EmploymentDetails {
  workModel: WorkModel;
  workSchedule: string;
  dressCode: string;
  probationPeriod: string;
  noticePeriod: string;
  overtimePolicy: string;
}

export interface BenefitsInfo {
  healthInsurance: boolean;
  dentalVision: boolean;
  retirement401k: boolean;
  paidTimeOff: string;
  sickLeave: string;
  parentalLeave: string;
  remoteStipend: boolean;
  learningBudget: boolean;
  gymMembership: boolean;
  stockOptions: boolean;
  customBenefits: string;
}

export interface CustomContent {
  additionalPolicies: string;
  proprietaryInfo: string;
  legalDisclaimer: string;
  stateSpecific: string;
}

export interface HandbookConfig {
  company: CompanyInfo;
  culture: CultureInfo;
  employment: EmploymentDetails;
  benefits: BenefitsInfo;
  sections: HandbookSection[];
  customContent: CustomContent;
  exportFormat: ExportFormat;
}

export interface GeneratedHandbook {
  id: string;
  title: string;
  sections: GeneratedSection[];
  metadata: {
    generatedAt: string;
    companyName: string;
    tone: ToneOfVoice;
    wordCount: number;
  };
}

export interface GeneratedSection {
  id: string;
  title: string;
  content: string;
  order: number;
}

export type WizardStep =
  | "company"
  | "culture"
  | "sections"
  | "employment"
  | "benefits"
  | "custom"
  | "preview"
  | "checkout";
