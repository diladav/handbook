import { GeneratedHandbook } from "@/types";

/**
 * Generates a well-formatted Markdown string optimized for Notion import
 * @param handbook The generated handbook
 * @returns Markdown string that can be pasted directly into Notion
 */
export function generateNotionMarkdown(handbook: GeneratedHandbook): string {
  const lines: string[] = [];

  // Title
  lines.push(`# ${handbook.title}`);
  lines.push("");
  lines.push(
    `*Generated on ${new Date().toLocaleDateString()} • ${handbook.metadata.wordCount} words*`
  );
  lines.push("");

  // Table of contents
  lines.push("## Table of Contents");
  lines.push("");
  for (let i = 0; i < handbook.sections.length; i++) {
    const section = handbook.sections[i];
    const sectionId = section.id;
    lines.push(`${i + 1}. [${section.title}](#${sectionId})`);
  }
  lines.push("");
  lines.push("---");
  lines.push("");

  // Content sections
  for (const section of handbook.sections) {
    lines.push(`## ${section.title}`);
    lines.push("");
    lines.push(section.content);
    lines.push("");
    lines.push("---");
    lines.push("");
  }

  // Footer
  lines.push("### Document Information");
  lines.push("");
  lines.push(`- **Company:** ${handbook.metadata.companyName}`);
  lines.push(`- **Tone:** ${handbook.metadata.tone}`);
  lines.push(`- **Generated:** ${handbook.metadata.generatedAt}`);
  lines.push(`- **Word Count:** ${handbook.metadata.wordCount}`);
  lines.push("");
  lines.push(
    "*This handbook is an informational document and does not constitute a contract of employment.*"
  );

  return lines.join("\n");
}

/**
 * Triggers a browser download of the handbook as a Markdown file
 * @param handbook The handbook to export
 * @param filename Optional filename for the download
 */
export function downloadAsMarkdown(
  handbook: GeneratedHandbook,
  filename?: string
): void {
  const markdown = generateNotionMarkdown(handbook);
  const blob = new Blob([markdown], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download =
    filename ||
    `${handbook.metadata.companyName.toLowerCase().replace(/\s+/g, "-")}-handbook.md`;

  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  URL.revokeObjectURL(url);
}

/**
 * Copies the Notion markdown to the clipboard
 * @param handbook The handbook to export
 */
export async function copyToClipboard(handbook: GeneratedHandbook): Promise<void> {
  const markdown = generateNotionMarkdown(handbook);
  try {
    await navigator.clipboard.writeText(markdown);
  } catch (err) {
    console.error("Failed to copy to clipboard:", err);
    throw new Error("Failed to copy handbook to clipboard");
  }
}
