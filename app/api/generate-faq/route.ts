/**
 * API route handler for generating FAQ documents from raw customer messages.
 */

import { NextRequest, NextResponse } from "next/server";
import { generateFAQFromMessages } from "@/lib/ai";

/**
 * POST /api/generate-faq
 * Receives raw text in the request body and returns a structured FAQ document.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text } = body as { text?: string };

    // Validate input
    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return NextResponse.json(
        { error: "Please provide non-empty text in the request body" },
        { status: 400 }
      );
    }

    // Generate FAQ document
    const faqDocument = await generateFAQFromMessages(text);

    return NextResponse.json(faqDocument, { status: 200 });
  } catch (error) {
    // Handle known errors with appropriate messages
    if (error instanceof Error) {
      // Check for API key errors
      if (error.message.includes("GROQ_API_KEY")) {
        console.error("API key error:", error.message);
        return NextResponse.json(
          { error: "Server configuration error. Please contact support." },
          { status: 500 }
        );
      }

      // Check for empty input errors (should be caught above, but handle just in case)
      if (error.message.includes("empty")) {
        return NextResponse.json(
          { error: "Please provide non-empty text" },
          { status: 400 }
        );
      }

      // Check for JSON parsing errors
      if (error.message.includes("parse") || error.message.includes("JSON")) {
        console.error("JSON parsing error:", error.message);
        return NextResponse.json(
          {
            error:
              "We had trouble interpreting the AI result. Please try again or build the FAQ manually.",
          },
          { status: 500 }
        );
      }

      // Generic AI/API errors
      console.error("FAQ generation error:", error.message);
      return NextResponse.json(
        {
          error: "Something went wrong while generating your FAQ. Please try again.",
        },
        { status: 500 }
      );
    }

    // Unknown error
    console.error("Unknown error during FAQ generation:", error);
    return NextResponse.json(
      {
        error: "Something went wrong while generating your FAQ. Please try again.",
      },
      { status: 500 }
    );
  }
}

