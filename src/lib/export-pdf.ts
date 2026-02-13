import jsPDF from "jspdf";
import { GeneratedHandbook, GeneratedSection } from "@/types";

/**
 * Generates a professional PDF document from a handbook
 * @param handbook The generated handbook to export
 * @returns A Promise that resolves to a Blob containing the PDF data
 */
export async function generatePDF(handbook: GeneratedHandbook): Promise<Blob> {
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - 2 * margin;

  let currentPage = 1;
  let yPosition = margin;

  /**
   * Helper function to add a new page if needed
   */
  const checkAndAddPage = (neededHeight: number): void => {
    if (yPosition + neededHeight > pageHeight - margin) {
      pdf.addPage();
      currentPage++;
      yPosition = margin;
      addPageHeader();
    }
  };

  /**
   * Helper function to add page header with company name
   */
  const addPageHeader = (): void => {
    if (currentPage > 1) {
      pdf.setFontSize(9);
      pdf.setTextColor(100, 100, 100);
      pdf.text(handbook.metadata.companyName, margin, margin - 5);
      pdf.setTextColor(0, 0, 0);
    }
  };

  /**
   * Helper function to add page footer with page number
   */
  const addPageFooter = (): void => {
    const pageCount = pdf.internal.pages.length - 1;
    for (let i = 1; i <= pageCount; i++) {
      pdf.setPage(i);
      pdf.setFontSize(8);
      pdf.setTextColor(100, 100, 100);
      pdf.text(
        `Page ${i}`,
        pageWidth - margin - 20,
        pageHeight - margin + 5,
        { align: "center" }
      );
    }
    pdf.setTextColor(0, 0, 0);
  };

  /**
   * Helper function to add text with wrapping
   */
  const addWrappedText = (
    text: string,
    fontSize: number,
    isBold: boolean = false
  ): number => {
    pdf.setFontSize(fontSize);
    if (isBold) {
      pdf.setFont("helvetica", "bold");
    } else {
      pdf.setFont("helvetica", "normal");
    }

    const lines = pdf.splitTextToSize(text, contentWidth);
    const lineHeight = fontSize * 0.35;
    const totalHeight = lines.length * lineHeight;

    checkAndAddPage(totalHeight + 5);

    pdf.text(lines, margin, yPosition);
    yPosition += totalHeight + 2;

    return totalHeight;
  };

  /**
   * Helper function to convert markdown to formatted text
   */
  const parseMarkdownContent = (content: string): void => {
    const lines = content.split("\n");

    for (const line of lines) {
      const trimmedLine = line.trim();

      if (!trimmedLine) {
        yPosition += 3;
        continue;
      }

      // Handle headers
      if (trimmedLine.startsWith("###")) {
        const headerText = trimmedLine.replace(/^#+\s*/, "");
        checkAndAddPage(8);
        addWrappedText(headerText, 11, true);
        yPosition += 2;
      } else if (trimmedLine.startsWith("##")) {
        const headerText = trimmedLine.replace(/^#+\s*/, "");
        checkAndAddPage(8);
        addWrappedText(headerText, 12, true);
        yPosition += 3;
      } else if (trimmedLine.startsWith("#")) {
        const headerText = trimmedLine.replace(/^#+\s*/, "");
        checkAndAddPage(10);
        addWrappedText(headerText, 14, true);
        yPosition += 4;
      }
      // Handle bullet points
      else if (trimmedLine.startsWith("-") || trimmedLine.startsWith("•")) {
        const bulletText = trimmedLine.replace(/^[-•]\s*/, "");
        checkAndAddPage(6);
        pdf.setFontSize(10);
        pdf.setFont("helvetica", "normal");
        const lines = pdf.splitTextToSize(bulletText, contentWidth - 5);
        const lineHeight = 10 * 0.35;

        pdf.text("•", margin + 2, yPosition);
        pdf.text(lines, margin + 7, yPosition);

        yPosition += lines.length * lineHeight + 1;
      }
      // Handle bold text (**text**)
      else if (trimmedLine.includes("**")) {
        const parts = trimmedLine.split(/\*\*([^*]+)\*\*/);
        checkAndAddPage(6);
        pdf.setFontSize(10);

        let xPos = margin;
        for (let i = 0; i < parts.length; i++) {
          const part = parts[i];
          if (i % 2 === 0) {
            pdf.setFont("helvetica", "normal");
          } else {
            pdf.setFont("helvetica", "bold");
          }
          pdf.text(part, xPos, yPosition);
          xPos += pdf.getTextWidth(part);
        }
        yPosition += 5;
      }
      // Handle regular paragraphs
      else {
        addWrappedText(trimmedLine, 10, false);
        yPosition += 2;
      }
    }
  };

  // === COVER PAGE ===
  pdf.setFontSize(28);
  pdf.setFont("helvetica", "bold");
  yPosition = pageHeight / 2 - 30;
  pdf.text(handbook.metadata.companyName, pageWidth / 2, yPosition, {
    align: "center",
  });

  yPosition += 20;
  pdf.setFontSize(24);
  pdf.setFont("helvetica", "normal");
  pdf.text("Employee Handbook", pageWidth / 2, yPosition, { align: "center" });

  yPosition += 40;
  pdf.setFontSize(10);
  pdf.setTextColor(100, 100, 100);
  pdf.text(
    `Generated on ${new Date().toLocaleDateString()}`,
    pageWidth / 2,
    yPosition,
    { align: "center" }
  );

  // === TABLE OF CONTENTS PAGE ===
  pdf.addPage();
  currentPage = 2;
  yPosition = margin + 10;
  addPageHeader();

  pdf.setFontSize(18);
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(0, 0, 0);
  pdf.text("Table of Contents", margin, yPosition);
  yPosition += 12;

  pdf.setFontSize(10);
  pdf.setFont("helvetica", "normal");

  for (let i = 0; i < handbook.sections.length; i++) {
    const section = handbook.sections[i];
    checkAndAddPage(6);

    // Determine page number where section starts (estimate)
    const pageNum = 3 + i;
    const tocLine = `${i + 1}. ${section.title}`;
    pdf.text(tocLine, margin, yPosition);
    yPosition += 6;
  }

  // === CONTENT PAGES ===
  for (const section of handbook.sections) {
    pdf.addPage();
    currentPage++;
    yPosition = margin;
    addPageHeader();

    // Section title
    pdf.setFontSize(18);
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(0, 0, 0);

    const lines = pdf.splitTextToSize(section.title, contentWidth);
    const titleHeight = lines.length * 6;

    checkAndAddPage(titleHeight + 5);
    pdf.text(lines, margin, yPosition);
    yPosition += titleHeight + 8;

    // Section content
    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(0, 0, 0);

    parseMarkdownContent(section.content);
    yPosition += 5;
  }

  // Add page footers
  addPageFooter();

  // Convert to blob
  const pdfBlob = pdf.output("blob");
  return pdfBlob;
}

/**
 * Converts markdown formatted text to plain text for PDF display
 * @param markdown The markdown string
 * @returns Plain text
 */
function markdownToText(markdown: string): string {
  return markdown
    .replace(/^#+\s+/gm, "") // Remove headers
    .replace(/\*\*([^*]+)\*\*/g, "$1") // Remove bold formatting
    .replace(/\*([^*]+)\*/g, "$1") // Remove italic formatting
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // Remove links
    .trim();
}

/**
 * Triggers a browser download of the generated PDF
 * @param handbook The handbook to export
 * @param filename Optional filename for the download
 */
export async function downloadPDF(
  handbook: GeneratedHandbook,
  filename?: string
): Promise<void> {
  const pdf = await generatePDF(handbook);
  const url = URL.createObjectURL(pdf);
  const a = document.createElement("a");
  a.href = url;
  a.download =
    filename ||
    `${handbook.metadata.companyName.toLowerCase().replace(/\s+/g, "-")}-handbook.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
