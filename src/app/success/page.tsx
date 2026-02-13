"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  Download,
  Copy,
  ExternalLink,
  ArrowLeft,
  FileText,
  Sparkles,
  CheckCircle2,
  FileJson,
  Share2,
} from "lucide-react";
import { useHandbookStore } from "@/store/handbook-store";
import {
  downloadPDF,
  generatePDF,
} from "@/lib/export-pdf";
import {
  downloadAsMarkdown,
  copyToClipboard,
} from "@/lib/export-notion";
import {
  downloadAsHTML,
  previewInNewWindow,
} from "@/lib/export-gdocs";

export default function SuccessPage() {
  const router = useRouter();
  const { generatedHandbook, isPaid, config } = useHandbookStore();
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState<string | null>(null);

  // Redirect if not paid or no handbook
  useEffect(() => {
    if (!isPaid) {
      router.push("/checkout");
    }
    if (!generatedHandbook) {
      router.push("/builder");
    }
  }, [isPaid, generatedHandbook, router]);

  if (!generatedHandbook) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-ink-50 via-white to-brand-50 px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900 mb-2">
            No handbook found
          </h1>
          <p className="text-ink-500 mb-6">
            Please go back and generate your handbook first.
          </p>
          <Link href="/builder" className="btn-brand">
            <ArrowLeft className="w-4 h-4" />
            Back to Builder
          </Link>
        </div>
      </div>
    );
  }

  const handleDownload = async (format: "pdf" | "notion" | "gdocs") => {
    setDownloading(format);
    try {
      if (format === "pdf") {
        await downloadPDF(generatedHandbook);
      } else if (format === "notion") {
        downloadAsMarkdown(generatedHandbook);
      } else if (format === "gdocs") {
        downloadAsHTML(generatedHandbook);
      }
    } catch (error) {
      console.error(`Failed to download ${format}:`, error);
    } finally {
      setDownloading(null);
    }
  };

  const handleCopyToClipboard = async () => {
    setCopied(true);
    try {
      await copyToClipboard(generatedHandbook);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
      setCopied(false);
    }
  };

  const handlePreview = () => {
    previewInNewWindow(generatedHandbook);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-ink-50 via-white to-brand-50 py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Confetti Animation */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-brand-400 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: -10,
              opacity: 1,
            }}
            animate={{
              y: window.innerHeight + 10,
              opacity: 0,
            }}
            transition={{
              duration: 2 + Math.random() * 1,
              delay: Math.random() * 0.5,
              repeat: Infinity,
              ease: "easeIn",
            }}
            style={{
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="space-y-8"
        >
          {/* Success Header */}
          <motion.div variants={itemVariants} className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
              className="flex justify-center mb-6"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30">
                <CheckCircle2 className="w-12 h-12 text-white" />
              </div>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl font-bold text-ink-900 mb-3">
              Your Handbook is Ready!
            </h1>
            <p className="text-lg text-ink-500">
              {generatedHandbook.metadata.companyName} Employee Handbook
            </p>
          </motion.div>

          {/* Handbook Summary Card */}
          <motion.div variants={itemVariants} className="card">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-ink-500 mb-1">Handbook</p>
                <p className="text-lg font-semibold text-ink-900 break-words">
                  {generatedHandbook.title}
                </p>
              </div>
              <div>
                <p className="text-sm text-ink-500 mb-1">Generated</p>
                <p className="text-lg font-semibold text-ink-900">
                  {new Date(generatedHandbook.metadata.generatedAt).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-ink-500 mb-1">Sections</p>
                <p className="text-lg font-semibold text-ink-900">
                  {generatedHandbook.sections.length}
                </p>
              </div>
              <div>
                <p className="text-sm text-ink-500 mb-1">Word Count</p>
                <p className="text-lg font-semibold text-ink-900">
                  {generatedHandbook.metadata.wordCount.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-ink-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-ink-500 mb-0.5">Tone</p>
                  <p className="font-semibold text-ink-900 capitalize">
                    {generatedHandbook.metadata.tone}
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-brand-100 border border-brand-200">
                  <Sparkles className="w-4 h-4 text-brand-600" />
                  <span className="text-sm font-medium text-brand-700">
                    AI Generated
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Download Section */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h2 className="text-2xl font-bold text-ink-900 flex items-center gap-2">
              <Download className="w-6 h-6 text-brand-600" />
              Download Your Handbook
            </h2>

            {/* Primary Format (based on config.exportFormat) */}
            <div className="card bg-gradient-to-br from-brand-50 to-brand-100/50 border-brand-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-ink-900 mb-1">
                    {config.exportFormat === "pdf"
                      ? "Download PDF"
                      : config.exportFormat === "notion"
                      ? "Download Markdown"
                      : "Download HTML"}
                  </h3>
                  <p className="text-sm text-ink-600">
                    {config.exportFormat === "pdf"
                      ? "Professional PDF format"
                      : config.exportFormat === "notion"
                      ? "Perfect for Notion"
                      : "For Google Docs import"}
                  </p>
                </div>

                <div className="flex gap-3">
                  {config.exportFormat === "pdf" && (
                    <>
                      <button
                        onClick={() => handleDownload("pdf")}
                        disabled={downloading === "pdf"}
                        className="btn-brand"
                      >
                        {downloading === "pdf" ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{
                                repeat: Infinity,
                                duration: 1,
                              }}
                            >
                              <Download className="w-4 h-4" />
                            </motion.div>
                            Downloading...
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4" />
                            Download
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => previewInNewWindow(generatedHandbook)}
                        className="btn-secondary"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Preview
                      </button>
                    </>
                  )}
                  {config.exportFormat === "notion" && (
                    <>
                      <button
                        onClick={() => handleDownload("notion")}
                        disabled={downloading === "notion"}
                        className="btn-brand"
                      >
                        {downloading === "notion" ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{
                                repeat: Infinity,
                                duration: 1,
                              }}
                            >
                              <Download className="w-4 h-4" />
                            </motion.div>
                            Downloading...
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4" />
                            Download
                          </>
                        )}
                      </button>
                      <button
                        onClick={handleCopyToClipboard}
                        className="btn-secondary"
                      >
                        <Copy className="w-4 h-4" />
                        {copied ? "Copied!" : "Copy"}
                      </button>
                    </>
                  )}
                  {config.exportFormat === "gdocs" && (
                    <>
                      <button
                        onClick={() => handleDownload("gdocs")}
                        disabled={downloading === "gdocs"}
                        className="btn-brand"
                      >
                        {downloading === "gdocs" ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{
                                repeat: Infinity,
                                duration: 1,
                              }}
                            >
                              <Download className="w-4 h-4" />
                            </motion.div>
                            Downloading...
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4" />
                            Download
                          </>
                        )}
                      </button>
                      <button
                        onClick={handlePreview}
                        className="btn-secondary"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Preview
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Alternative Formats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {config.exportFormat !== "pdf" && (
                <div className="card hover:border-brand-300 transition-colors">
                  <h3 className="font-semibold text-ink-900 mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-brand-600" />
                    PDF Format
                  </h3>
                  <p className="text-sm text-ink-600 mb-4">
                    Professional PDF with formatting and page breaks
                  </p>
                  <button
                    onClick={() => handleDownload("pdf")}
                    disabled={downloading === "pdf"}
                    className="btn-secondary w-full"
                  >
                    {downloading === "pdf" ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            repeat: Infinity,
                            duration: 1,
                          }}
                        >
                          <Download className="w-4 h-4" />
                        </motion.div>
                        Downloading...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        Download PDF
                      </>
                    )}
                  </button>
                </div>
              )}

              {config.exportFormat !== "notion" && (
                <div className="card hover:border-brand-300 transition-colors">
                  <h3 className="font-semibold text-ink-900 mb-3 flex items-center gap-2">
                    <FileJson className="w-4 h-4 text-brand-600" />
                    Notion Format
                  </h3>
                  <p className="text-sm text-ink-600 mb-4">
                    Markdown for Notion or paste directly into your workspace
                  </p>
                  <button
                    onClick={() => handleDownload("notion")}
                    disabled={downloading === "notion"}
                    className="btn-secondary w-full"
                  >
                    {downloading === "notion" ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            repeat: Infinity,
                            duration: 1,
                          }}
                        >
                          <Download className="w-4 h-4" />
                        </motion.div>
                        Downloading...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        Download Markdown
                      </>
                    )}
                  </button>
                </div>
              )}

              {config.exportFormat !== "gdocs" && (
                <div className="card hover:border-brand-300 transition-colors">
                  <h3 className="font-semibold text-ink-900 mb-3 flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-brand-600" />
                    Google Docs Format
                  </h3>
                  <p className="text-sm text-ink-600 mb-4">
                    HTML ready to import into Google Docs or any word processor
                  </p>
                  <button
                    onClick={() => handleDownload("gdocs")}
                    disabled={downloading === "gdocs"}
                    className="btn-secondary w-full"
                  >
                    {downloading === "gdocs" ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            repeat: Infinity,
                            duration: 1,
                          }}
                        >
                          <Download className="w-4 h-4" />
                        </motion.div>
                        Downloading...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        Download HTML
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </motion.div>

          {/* What's Next */}
          <motion.div variants={itemVariants} className="card bg-gradient-to-br from-accent-violet/5 to-brand-50 border-accent-violet/20">
            <h2 className="text-2xl font-bold text-ink-900 mb-6">
              What's Next?
            </h2>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                  1
                </div>
                <div>
                  <p className="font-medium text-ink-900">Review and customize your handbook</p>
                  <p className="text-sm text-ink-600">
                    Make any edits directly in your preferred format
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                  2
                </div>
                <div>
                  <p className="font-medium text-ink-900">Have your legal team review compliance sections</p>
                  <p className="text-sm text-ink-600">
                    Ensure all policies align with your state's employment laws
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                  3
                </div>
                <div>
                  <p className="font-medium text-ink-900">Share with your team</p>
                  <p className="text-sm text-ink-600">
                    Get acknowledgment signatures from all employees
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                  4
                </div>
                <div>
                  <p className="font-medium text-ink-900">Schedule annual reviews</p>
                  <p className="text-sm text-ink-600">
                    Review and update your handbook yearly to stay current
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Footer Navigation */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/builder"
              className="btn-secondary text-center"
            >
              <Sparkles className="w-4 h-4" />
              Build Another Handbook
            </Link>
            <Link href="/" className="btn-ghost text-center">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
