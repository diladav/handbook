import { OpenAI } from "openai";
import {
  HandbookConfig,
  GeneratedHandbook,
  GeneratedSection,
} from "@/types";

/**
 * Generates employee handbook content using OpenAI's GPT-4o model
 * @param config The handbook configuration with company info, culture, employment details, and benefits
 * @returns A structured GeneratedHandbook object with all sections
 */
export async function generateHandbook(
  config: HandbookConfig
): Promise<GeneratedHandbook> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY environment variable is not set");
  }

  const client = new OpenAI({ apiKey });

  // Get enabled sections with their details
  const enabledSections = config.sections.filter((s) => s.enabled);
  const sectionsList = enabledSections
    .map((s) => `- ${s.title}: ${s.description}`)
    .join("\n");

  // Build comprehensive system prompt
  const systemPrompt = buildSystemPrompt(config, sectionsList);

  // Build user prompt with all configuration details
  const userPrompt = buildUserPrompt(config, enabledSections);

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No content returned from OpenAI");
    }

    const parsed = JSON.parse(content);
    const handbook = transformToHandbook(parsed, config);

    return handbook;
  } catch (error) {
    // Try fallback with gpt-4o-mini
    if (
      error instanceof Error &&
      error.message.includes("model")
    ) {
      console.warn(
        "gpt-4o not available, falling back to gpt-4o-mini"
      );

      const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          {
            role: "user",
            content: userPrompt,
          },
        ],
        temperature: 0.7,
        response_format: { type: "json_object" },
      });

      const content = response.choices[0].message.content;
      if (!content) {
        throw new Error("No content returned from OpenAI");
      }

      const parsed = JSON.parse(content);
      const handbook = transformToHandbook(parsed, config);

      return handbook;
    }

    throw new Error(`Failed to generate handbook: ${error}`);
  }
}

/**
 * Builds the system prompt that instructs GPT-4 how to write the handbook
 */
function buildSystemPrompt(config: HandbookConfig, sectionsList: string): string {
  const { company, culture } = config;

  return `You are an expert employee handbook writer with 20+ years of experience creating professional, legally-sound handbooks for companies of all sizes.

You are writing an employee handbook for ${company.name}, a ${company.industry} company with ${company.size} employees.

COMPANY CONTEXT:
- Company Name: ${company.name}
- Industry: ${company.industry}
- Founded: ${company.founded}
- Location: ${company.location}
- Website: ${company.website}
- Company Size: ${company.size} employees
- CEO/Founder: ${culture.ceoName}
- Mission: ${culture.mission}
- Vision: ${culture.vision}
- Core Values: ${culture.values.join(", ")}

TONE AND VOICE:
Write in a ${culture.toneOfVoice} tone of voice. This means:
${getToneGuidelines(culture.toneOfVoice)}

HANDBOOK SECTIONS TO GENERATE:
${sectionsList}

INSTRUCTIONS:
1. Generate ONLY the sections listed above. Do not add extra sections.
2. Each section should be comprehensive, professional, and production-ready.
3. Write in clear, accessible language while maintaining professionalism.
4. Ensure all content is legally sound and follows best practices for employment handbooks.
5. Use the company's mission, values, and culture throughout to make the handbook authentic.
6. Format content using markdown syntax (use ## for subsection headers, **bold** for emphasis, - for lists).
7. Each section should be 300-800 words depending on importance.
8. Make the content specific to ${company.name} - avoid generic placeholders.
9. Ensure the handbook reflects the company's ${culture.toneOfVoice} tone throughout.
10. Return the response as valid JSON with the structure: { "sections": [{ "title": "...", "content": "..." }, ...] }

QUALITY REQUIREMENTS:
- Content must be internally consistent
- All sections should work together as a cohesive document
- Include specific examples and context from the company information provided
- Make policies clear and easy to understand
- Ensure compliance with standard employment practices`;
}

/**
 * Builds the user prompt with all configuration details
 */
function buildUserPrompt(
  config: HandbookConfig,
  enabledSections: any[]
): string {
  const { company, culture, employment, benefits, customContent } = config;

  let prompt = `Please generate a comprehensive employee handbook for ${company.name}.

COMPANY DETAILS:
- Name: ${company.name}
- Industry: ${company.industry}
- Size: ${company.size} employees
- Location: ${company.location}
- Founded: ${company.founded}
- Website: ${company.website}
- CEO/Founder: ${culture.ceoName}

CULTURE & VALUES:
- Mission: ${culture.mission}
- Vision: ${culture.vision}
- Values: ${culture.values.join(", ")}
- Welcome Message from Leadership: ${culture.welcomeMessage}

EMPLOYMENT DETAILS:
- Work Model: ${employment.workModel}
- Work Schedule: ${employment.workSchedule}
- Dress Code: ${employment.dressCode}
- Probation Period: ${employment.probationPeriod}
- Notice Period: ${employment.noticePeriod}
- Overtime Policy: ${employment.overtimePolicy}

BENEFITS INFORMATION:
- Health Insurance: ${benefits.healthInsurance ? "Yes" : "No"}
- Dental & Vision: ${benefits.dentalVision ? "Yes" : "No"}
- 401(k)/Retirement: ${benefits.retirement401k ? "Yes" : "No"}
- Paid Time Off: ${benefits.paidTimeOff}
- Sick Leave: ${benefits.sickLeave}
- Parental Leave: ${benefits.parentalLeave}
- Remote Work Stipend: ${benefits.remoteStipend ? "Yes" : "No"}
- Learning & Development Budget: ${benefits.learningBudget ? "Yes" : "No"}
- Gym Membership: ${benefits.gymMembership ? "Yes" : "No"}
- Stock Options: ${benefits.stockOptions ? "Yes" : "No"}
- Custom Benefits: ${benefits.customBenefits || "None"}

SECTIONS TO GENERATE (in order):
${enabledSections.map((s) => `- ${s.title}`).join("\n")}`;

  if (customContent.additionalPolicies) {
    prompt += `\n\nADDITIONAL POLICIES TO INCLUDE:\n${customContent.additionalPolicies}`;
  }

  if (customContent.proprietaryInfo) {
    prompt += `\n\nPROPRIETARY INFORMATION TO INCLUDE:\n${customContent.proprietaryInfo}`;
  }

  if (customContent.stateSpecific) {
    prompt += `\n\nSTATE-SPECIFIC REQUIREMENTS:\n${customContent.stateSpecific}`;
  }

  if (customContent.legalDisclaimer) {
    prompt += `\n\nLEGAL DISCLAIMER TO INCLUDE:\n${customContent.legalDisclaimer}`;
  }

  prompt += `\n\nReturn the response as JSON with this exact structure:
{
  "sections": [
    {
      "title": "Section Title",
      "content": "Section content in markdown format..."
    }
  ]
}`;

  return prompt;
}

/**
 * Gets tone-specific writing guidelines
 */
function getToneGuidelines(tone: string): string {
  const guidelines: Record<string, string> = {
    professional:
      "- Use formal language and business terminology\n- Maintain a respectful, authoritative tone\n- Be clear and direct in all communications\n- Focus on accuracy and compliance",
    friendly:
      "- Use warm, approachable language\n- Include personal touches while staying professional\n- Use contractions naturally\n- Make policies feel welcoming rather than punitive",
    casual:
      "- Use conversational, relaxed language\n- Include personality and humor where appropriate\n- Be less formal while staying clear\n- Make content feel accessible and easy to read",
    bold:
      "- Use confident, assertive language\n- Highlight innovation and uniqueness\n- Be direct about expectations\n- Celebrate company strengths and culture",
    warm:
      "- Use empathetic, caring language\n- Show genuine interest in employee wellbeing\n- Balance professionalism with heart\n- Make employees feel valued and supported",
  };

  return guidelines[tone] || guidelines["professional"];
}

/**
 * Transforms OpenAI response into GeneratedHandbook structure
 */
function transformToHandbook(
  parsed: any,
  config: HandbookConfig
): GeneratedHandbook {
  const sections: GeneratedSection[] = (parsed.sections || []).map(
    (section: any, index: number) => ({
      id: section.title.toLowerCase().replace(/\s+/g, "-"),
      title: section.title,
      content: section.content,
      order: index,
    })
  );

  const wordCount = sections.reduce(
    (count, section) => count + section.content.split(/\s+/).length,
    0
  );

  return {
    id: `handbook-${Date.now()}`,
    title: `${config.company.name} Employee Handbook`,
    sections,
    metadata: {
      generatedAt: new Date().toISOString(),
      companyName: config.company.name,
      tone: config.culture.toneOfVoice,
      wordCount,
    },
  };
}
