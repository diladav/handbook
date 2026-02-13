"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useHandbookStore } from "@/store/handbook-store";

/**
 * Preview route — seeds mock data into the store then redirects to /success.
 * Visit /success/preview to see the success page with sample data.
 * Safe to delete in production.
 */
export default function SuccessPreview() {
  const router = useRouter();
  const { setGeneratedHandbook, setIsPaid, updateCompany } = useHandbookStore();

  useEffect(() => {
    // Inject mock data
    updateCompany({ name: "Acme Corp", industry: "technology", size: "51-200" });

    setGeneratedHandbook({
      id: "preview-handbook-001",
      title: "Acme Corp Employee Handbook",
      sections: [
        { id: "welcome", title: "Welcome & CEO Letter", content: "Welcome to Acme Corp! We are thrilled to have you join our team...", order: 1 },
        { id: "company-overview", title: "Company Overview", content: "Acme Corp was founded in 2018 with a mission to...", order: 2 },
        { id: "culture-values", title: "Culture & Values", content: "At Acme Corp, our culture is built on five core values...", order: 3 },
        { id: "employment-policies", title: "Employment Policies", content: "Acme Corp is an equal opportunity employer...", order: 4 },
        { id: "code-of-conduct", title: "Code of Conduct", content: "All employees are expected to maintain the highest standards...", order: 5 },
        { id: "compensation", title: "Compensation & Benefits", content: "We offer competitive compensation packages...", order: 6 },
        { id: "time-off", title: "Time Off & Leave", content: "We believe in work-life balance...", order: 7 },
        { id: "work-arrangements", title: "Work Arrangements", content: "We offer flexible hybrid work arrangements...", order: 8 },
        { id: "anti-harassment", title: "Anti-Harassment & DEI", content: "Acme Corp is committed to providing a workplace free from harassment...", order: 9 },
        { id: "performance", title: "Performance & Growth", content: "We conduct performance reviews semi-annually...", order: 10 },
        { id: "technology", title: "Technology & Data", content: "All company devices and systems must be used responsibly...", order: 11 },
        { id: "safety", title: "Health & Safety", content: "Employee safety is our top priority...", order: 12 },
        { id: "acknowledgment", title: "Acknowledgment & Signature", content: "By signing below, I acknowledge that I have received...", order: 13 },
      ],
      metadata: {
        generatedAt: new Date().toISOString(),
        companyName: "Acme Corp",
        tone: "professional",
        wordCount: 14250,
      },
    });

    setIsPaid(true);

    // Navigate to the real success page
    router.push("/success");
  }, [router, setGeneratedHandbook, setIsPaid, updateCompany]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-ink-500">Loading preview...</p>
    </div>
  );
}
