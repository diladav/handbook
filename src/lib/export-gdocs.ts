import { GeneratedHandbook } from "@/types";

/**
 * Generates clean HTML optimized for Google Docs import
 * @param handbook The generated handbook
 * @returns HTML string that can be imported into Google Docs
 */
export function generateGDocsHTML(handbook: GeneratedHandbook): string {
  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(handbook.title)}</title>
  <style>
    body {
      font-family: 'Arial', 'Helvetica', sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 8.5in;
      margin: 0;
      padding: 0.5in;
    }

    .cover-page {
      text-align: center;
      padding: 2in 0;
      page-break-after: always;
    }

    .cover-title {
      font-size: 32pt;
      font-weight: bold;
      margin: 1in 0 0.5in 0;
      color: #1a1a1a;
    }

    .cover-subtitle {
      font-size: 20pt;
      font-weight: normal;
      margin: 0.5in 0 2in 0;
      color: #666;
    }

    .cover-date {
      font-size: 11pt;
      color: #999;
    }

    .toc {
      page-break-after: always;
    }

    .toc-title {
      font-size: 18pt;
      font-weight: bold;
      margin: 0 0 0.5in 0;
    }

    .toc-item {
      font-size: 11pt;
      margin: 0.15in 0;
      padding-left: 0.5in;
    }

    .toc-item-number {
      display: inline-block;
      width: 0.3in;
    }

    h1 {
      font-size: 18pt;
      font-weight: bold;
      margin: 0.5in 0 0.25in 0;
      padding-top: 0.25in;
      border-top: 1px solid #ddd;
      page-break-after: avoid;
      color: #1a1a1a;
    }

    h2 {
      font-size: 14pt;
      font-weight: bold;
      margin: 0.3in 0 0.15in 0;
      page-break-after: avoid;
      color: #333;
    }

    h3 {
      font-size: 12pt;
      font-weight: bold;
      margin: 0.2in 0 0.1in 0;
      page-break-after: avoid;
      color: #555;
    }

    p {
      font-size: 11pt;
      margin: 0.15in 0;
      text-align: justify;
    }

    ul {
      font-size: 11pt;
      margin: 0.15in 0;
      padding-left: 0.5in;
    }

    li {
      margin: 0.1in 0;
      text-align: justify;
    }

    strong {
      font-weight: bold;
      color: #1a1a1a;
    }

    em {
      font-style: italic;
      color: #666;
    }

    .header {
      text-align: center;
      font-size: 10pt;
      color: #999;
      margin: 0.25in 0;
      font-style: italic;
    }

    .section-divider {
      margin: 0.3in 0;
      border-bottom: 1px solid #ddd;
    }

    .metadata {
      font-size: 9pt;
      color: #999;
      margin-top: 0.5in;
      padding-top: 0.25in;
      border-top: 1px solid #eee;
    }

    .disclaimer {
      font-size: 10pt;
      color: #666;
      font-style: italic;
      margin: 0.25in 0;
      padding: 0.15in;
      background-color: #f9f9f9;
      border-left: 3px solid #ddd;
    }

    @media print {
      h1 {
        page-break-before: always;
      }
    }
  </style>
</head>
<body>
  <!-- Cover Page -->
  <div class="cover-page">
    <div class="cover-title">${escapeHtml(handbook.metadata.companyName)}</div>
    <div class="cover-subtitle">Employee Handbook</div>
    <div class="cover-date">Generated on ${new Date().toLocaleDateString()}</div>
  </div>

  <!-- Table of Contents -->
  <div class="toc">
    <h1>Table of Contents</h1>
    ${handbook.sections
      .map(
        (section, idx) =>
          `<div class="toc-item"><span class="toc-item-number">${idx + 1}.</span> <strong>${escapeHtml(section.title)}</strong></div>`
      )
      .join("\n    ")}
  </div>

  <!-- Content Sections -->
  ${handbook.sections
    .map((section) => {
      const contentHtml = markdownToHtml(section.content);
      return `<h1>${escapeHtml(section.title)}</h1>
  ${contentHtml}
  <div class="section-divider"></div>`;
    })
    .join("\n  ")}

  <!-- Footer -->
  <div class="metadata">
    <p><strong>Document Information</strong></p>
    <ul>
      <li><strong>Company:</strong> ${escapeHtml(handbook.metadata.companyName)}</li>
      <li><strong>Tone:</strong> ${escapeHtml(handbook.metadata.tone)}</li>
      <li><strong>Generated:</strong> ${new Date(handbook.metadata.generatedAt).toLocaleDateString()}</li>
      <li><strong>Word Count:</strong> ${handbook.metadata.wordCount.toLocaleString()}</li>
    </ul>
  </div>

  <div class="disclaimer">
    <p>This handbook is an informational document and does not constitute a contract of employment. It is subject to change at the sole discretion of the company. Employment is at-will unless otherwise stated in a separate written agreement.</p>
  </div>
</body>
</html>`;

  return html;
}

/**
 * Converts markdown to HTML for Google Docs
 * @param markdown The markdown string
 * @returns HTML string
 */
function markdownToHtml(markdown: string): string {
  let html = markdown;

  // Escape HTML special characters first
  html = html.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // H1-H6 headers
  html = html.replace(/^### (.*?)$/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.*?)$/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.*?)$/gm, "<h1>$1</h1>");

  // Bold text
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

  // Italic text
  html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");

  // Bullet lists
  html = html.replace(
    /^[-•] (.*?)$/gm,
    "<li>$1</li>"
  );
  // Wrap consecutive list items in <ul>
  html = html.replace(/(<li>[\s\S]*?<\/li>)(?=\s*(?:<li>|$))/gm,
    (match) => {
      const items = match.match(/<li>[\s\S]*?<\/li>/g) || [];
      if (items.length > 0) {
        return `<ul>${match}</ul>`;
      }
      return match;
    }
  );

  // Wrap consecutive list items
  html = html.replace(/(<li>.*?<\/li>\s*)+/g, (match) => {
    if (!match.includes("<ul>")) {
      return `<ul>${match}</ul>`;
    }
    return match;
  });

  // Paragraphs - wrap non-empty lines that aren't already wrapped
  const lines = html.split("\n");
  const processedLines: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      processedLines.push("");
      continue;
    }

    // Check if line is already wrapped in a tag
    if (
      trimmed.startsWith("<") &&
      (trimmed.startsWith("<h") ||
        trimmed.startsWith("<ul>") ||
        trimmed.startsWith("<li>") ||
        trimmed.startsWith("<p>"))
    ) {
      processedLines.push(line);
    } else if (trimmed.length > 0) {
      processedLines.push(`<p>${trimmed}</p>`);
    }
  }

  html = processedLines.join("\n");

  // Clean up multiple consecutive line breaks
  html = html.replace(/\n\n+/g, "\n");

  return html;
}

/**
 * Escapes HTML special characters
 * @param text The text to escape
 * @returns Escaped HTML text
 */
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}

/**
 * Triggers a browser download of the handbook as an HTML file
 * @param handbook The handbook to export
 * @param filename Optional filename for the download
 */
export function downloadAsHTML(
  handbook: GeneratedHandbook,
  filename?: string
): void {
  const html = generateGDocsHTML(handbook);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download =
    filename ||
    `${handbook.metadata.companyName.toLowerCase().replace(/\s+/g, "-")}-handbook.html`;

  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  URL.revokeObjectURL(url);
}

/**
 * Opens the handbook in a new window for preview/printing
 * @param handbook The handbook to preview
 */
export function previewInNewWindow(handbook: GeneratedHandbook): void {
  const html = generateGDocsHTML(handbook);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  window.open(url, "_blank");
}
