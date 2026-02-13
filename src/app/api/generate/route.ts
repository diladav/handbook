import { NextRequest, NextResponse } from "next/server";
import { generateHandbook } from "@/lib/openai";
import { getDefaultHandbook } from "@/lib/templates";
import type { HandbookConfig } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const config: HandbookConfig = await request.json();

    // Validate required fields
    if (!config.company?.name) {
      return NextResponse.json(
        { error: "Company name is required" },
        { status: 400 }
      );
    }

    let handbook;

    // Try OpenAI first, fall back to templates
    if (process.env.OPENAI_API_KEY) {
      try {
        handbook = await generateHandbook(config);
      } catch (aiError) {
        console.error("OpenAI generation failed, falling back to templates:", aiError);
        handbook = getDefaultHandbook(config);
      }
    } else {
      console.log("No OpenAI API key found, using template generation");
      handbook = getDefaultHandbook(config);
    }

    return NextResponse.json(handbook);
  } catch (error) {
    console.error("Handbook generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate handbook. Please try again." },
      { status: 500 }
    );
  }
}
