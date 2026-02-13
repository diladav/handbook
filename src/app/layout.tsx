import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HandbookForge — Build Your Company Handbook in Minutes",
  description:
    "Create a professional, customized employee handbook tailored to your company. Powered by AI. Download as PDF, Notion, or Google Docs.",
  openGraph: {
    title: "HandbookForge — Build Your Company Handbook in Minutes",
    description:
      "Create a professional, customized employee handbook tailored to your company.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
