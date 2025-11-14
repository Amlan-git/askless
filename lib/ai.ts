/**
 * AI integration for generating FAQ documents from raw customer messages.
 */

import Groq from "groq-sdk";
import { FAQDocument, normalizeFAQDocument } from "./faq";

/**
 * Generates a structured FAQ document from raw customer messages using AI.
 * @param rawText - The raw text containing customer messages, questions, or support logs.
 * @returns A Promise that resolves to a normalized FAQDocument.
 * @throws Error if rawText is empty, if the API call fails, or if JSON parsing fails.
 */
export async function generateFAQFromMessages(rawText: string): Promise<FAQDocument> {
  // Validate input
  if (!rawText || rawText.trim().length === 0) {
    throw new Error("Raw text cannot be empty");
  }

  // Get API key from environment
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY environment variable is not set");
  }

  // Build the prompt
  const prompt = buildFAQGenerationPrompt(rawText);

  // Initialize Groq client
  const groq = new Groq({ apiKey });

  // Call Groq API
  let responseText: string;
  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0,
    });

    if (!response.choices?.[0]?.message?.content) {
      throw new Error("Invalid response format from Groq API: missing content");
    }

    responseText = response.choices[0].message.content;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to generate FAQ: ${error.message}`);
    }
    throw new Error("Failed to generate FAQ: Unknown error occurred");
  }

  // Parse JSON response
  let parsedDocument: FAQDocument;
  try {
    // Strip markdown code blocks if present (some models wrap JSON in ```json blocks)
    let cleanedText = responseText.trim();
    if (cleanedText.startsWith("```")) {
      // Remove opening code block marker (```json or ```)
      cleanedText = cleanedText.replace(/^```(?:json)?\s*\n?/, "");
      // Remove closing code block marker
      cleanedText = cleanedText.replace(/\n?```\s*$/, "");
      cleanedText = cleanedText.trim();
    }

    const parsed = JSON.parse(cleanedText) as unknown;

    // Basic type validation
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      !("title" in parsed) ||
      typeof parsed.title !== "string" ||
      !("categories" in parsed) ||
      !Array.isArray(parsed.categories)
    ) {
      throw new Error("Invalid JSON structure: missing required fields");
    }

    parsedDocument = parsed as FAQDocument;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error(`Failed to parse AI response as JSON: ${error.message}`);
    }
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Failed to parse AI response: Unknown error occurred");
  }

  // Normalize the document to ensure all IDs are present
  return normalizeFAQDocument(parsedDocument);
}

/**
 * Builds the prompt for FAQ generation based on the project requirements.
 * @param rawText - The raw customer messages text.
 * @returns The formatted prompt string.
 */
function buildFAQGenerationPrompt(rawText: string): string {
  return `You are helping Askless, a tool that converts messy customer messages into clean, structured FAQ documents.

TASK:
Analyze the following raw customer messages and create a structured FAQ document.

INPUT:
${rawText}

INSTRUCTIONS:
1. Extract distinct customer questions from the messages above.
2. Group similar questions into logical categories (e.g., "Pricing", "Shipping", "Product Features", "Support", "Returns").
3. For each question, generate a short, simple answer based on the context provided in the messages.
4. If there is not enough context to provide a specific answer, use this exact placeholder: "Please contact us for more details."
5. Do NOT invent specific prices, policies, or details that are not present in the input text.
6. Do NOT make legal, medical, or financial guarantees.
7. Do NOT fabricate detailed terms & conditions.
8. Keep answers concise and helpful, but safe and accurate.

OUTPUT FORMAT:
You MUST return ONLY a valid JSON object with no additional text, markdown, code blocks, or explanations before or after the JSON. The JSON must match this exact structure:
{
  "title": "Frequently Asked Questions",
  "description": "Auto-generated FAQ based on customer messages.",
  "categories": [
    {
      "id": "a-unique-uuid-string",
      "name": "Category Name",
      "faqs": [
        {
          "id": "another-unique-uuid-string",
          "question": "The customer's question",
          "answer": "A helpful answer based on the messages, or 'Please contact us for more details.' if context is insufficient"
        }
      ]
    }
  ]
}

CRITICAL REQUIREMENTS:
- Return ONLY the JSON object, nothing else.
- Do NOT wrap the JSON in markdown code blocks or add any explanatory text.
- Include unique IDs for each category and FAQ item (you can use placeholder UUIDs, they will be normalized).
- Ensure all required fields are present: title (string), description (string, optional), categories (array).
- Each category must have: id (string), name (string), faqs (array).
- Each FAQ item must have: id (string), question (string), answer (string).
- Group questions logically into 3-8 categories.
- Include at least one FAQ item per category.
- The response must be parseable as valid JSON.`;
}

