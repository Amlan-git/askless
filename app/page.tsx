"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AuroraBackground } from "@/components/ui/aurora-background";

export default function HomePage() {
  const [rawText, setRawText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleGenerate = async () => {
    // Clear previous errors
    setError(null);

    // Validate input
    if (!rawText.trim()) {
      setError("Please paste some messages first.");
      return;
    }

    setIsGenerating(true);

    try {
      const response = await fetch("/api/generate-faq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: rawText }),
      });

      if (!response.ok) {
        const errorData = (await response.json()) as { error?: string };
        throw new Error(
          errorData.error || "Something went wrong while generating your FAQ."
        );
      }

      const faqDocument = (await response.json()) as {
        title: string;
        description?: string;
        categories: unknown[];
      };

      // Save to localStorage
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(
            "askless_faq_document",
            JSON.stringify(faqDocument)
          );
        } catch (e) {
          console.error("Failed to save FAQ to localStorage", e);
        }
      }

      // Navigate to editor
      router.push("/editor");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong while generating your FAQ. Please try again.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePasteExample = () => {
    const exampleText = `Customer: How much does shipping cost?
Customer: Do you ship internationally?
Customer: What's your return policy?
Customer: Can I get a refund if I'm not satisfied?
Customer: How long does delivery take?
Customer: Do you accept PayPal?
Customer: What payment methods do you accept?
Customer: Is there a warranty on your products?
Customer: Can I track my order?`;
    setRawText(exampleText);
    setError(null);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-200 via-purple-100 to-pink-200">
      {/* Aurora Background */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,0.3), transparent),
            radial-gradient(ellipse 60% 40% at 100% 50%, rgba(236,72,153,0.25), transparent),
            radial-gradient(ellipse 60% 40% at 0% 50%, rgba(34,211,238,0.25), transparent),
            radial-gradient(ellipse 80% 50% at 50% 100%, rgba(168,85,247,0.2), transparent)
          `,
        }}
      />
      
      {/* Noise Texture Overlay */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.02] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Subtle Vignette */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background: "radial-gradient(circle at center, transparent 0%, transparent 50%, rgba(139,92,246,0.1) 100%)",
        }}
      />

      {/* Top Navigation */}
      <nav className="relative border-b border-gray-200/50 bg-white/70 backdrop-blur-md sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-2 text-xl font-semibold text-gray-900">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="asklessMiniSpark" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#6366f1"/>
                      <stop offset="50%" stopColor="#a855f7"/>
                      <stop offset="100%" stopColor="#ec4899"/>
                    </linearGradient>
                  </defs>
                  <path
                    d="M11 1 L12.2 8.8 L21 11 L12.2 13.2 L11 21 L9.8 13.2 L1 11 L9.8 8.8 Z"
                    fill="url(#asklessMiniSpark)"
                  />
                </svg>
                Askless
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="https://github.com"
                className="text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                GitHub
              </Link>
              <Link
                href="/view"
                className="text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                View sample
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-200/50 py-20 sm:py-32">
        {/* Aurora Background */}
        <div className="absolute inset-0">
          <AuroraBackground className="h-full w-full" showRadialGradient={true}>
            <div className="absolute inset-0" />
          </AuroraBackground>
        </div>
        
        {/* Radial Glow Behind Hero */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.25),rgba(139,92,246,0.15),transparent_70%)] pointer-events-none" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left: Hero Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                  Turn messy chats into a clean FAQ in one click.
                </h1>
                <p className="text-lg text-gray-600 sm:text-xl">
                  Paste your customer messages, support chats, or emails. Askless uses AI to extract questions, organize them into categories, and generate a professional FAQ page you can share instantly.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue-100">
                    <svg
                      className="h-3 w-3 text-blue-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">AI-powered extraction</span> - Automatically identifies distinct questions from messy conversations
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue-100">
                    <svg
                      className="h-3 w-3 text-blue-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Smart categorization</span> - Groups related questions into logical categories like Pricing, Shipping, Support
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue-100">
                    <svg
                      className="h-3 w-3 text-blue-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Edit & share instantly</span> - Refine the generated FAQ and get a shareable link in seconds
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                  Designed for teams, creators, indie-founders and growing businesses
                </span>
                <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                  Powered by Groq 
                </span>
              </div>
            </div>

            {/* Right: Interactive Card */}
            <div className="relative group">
              <div className="rounded-2xl border border-white/30 bg-white/40 backdrop-blur-xl p-6 shadow-lg shadow-black/5 ring-1 ring-white/20 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 hover:scale-[1.02] hover:border-white/50 hover:bg-white/50 sm:p-8">
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="raw-messages"
                      className="block text-sm font-medium text-gray-900 mb-2"
                    >
                      Paste your messages
                    </label>
                    <textarea
                      id="raw-messages"
                      value={rawText}
                      onChange={(e) => {
                        setRawText(e.target.value);
                        setError(null);
                      }}
                      placeholder="Customer: How much does shipping cost?&#10;Customer: Do you ship internationally?&#10;Customer: What's your return policy?"
                      className="w-full min-h-[200px] rounded-xl border border-white/40 bg-white/60 backdrop-blur-sm px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 shadow-inner shadow-black/5 transition-all focus:border-indigo-400/60 focus:bg-white/80 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-[240px]"
                      disabled={isGenerating}
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <div className="space-y-3">
                    {/* Gradient Border Wrapper */}
                    <div className="group/btn relative">
                      <div className="absolute -inset-[2px] rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-75 blur-sm transition-all duration-300 group-hover/btn:opacity-100 group-hover/btn:blur-md" />
                      <button
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className="relative w-full rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:from-indigo-600 disabled:hover:via-purple-600 disabled:hover:to-pink-600 disabled:hover:scale-100 disabled:hover:shadow-none"
                      >
                        {isGenerating ? (
                          <span className="flex items-center justify-center gap-2">
                            <svg
                              className="h-4 w-4 animate-spin"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              />
                            </svg>
                            Generating FAQ...
                          </span>
                        ) : (
                          "Generate FAQ"
                        )}
                      </button>
                    </div>
                    <button
                      onClick={handlePasteExample}
                      disabled={isGenerating}
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-all duration-300 hover:bg-indigo-50 hover:border-indigo-300 hover:scale-[1.02] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                    >
                      Paste example messages
                    </button>
                  </div>

                  <p className="text-xs text-gray-500 text-center">
                    We don't store your messages.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mini FAQ Preview */}
      <section className="relative border-b border-gray-200/50 bg-white/50 backdrop-blur-md py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-2xl font-semibold text-gray-900 mb-8">
              See what you'll get
            </h2>
            <div className="rounded-2xl border border-white/30 bg-white/40 backdrop-blur-xl p-8 shadow-lg shadow-black/5 ring-1 ring-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-white/50 hover:bg-white/50">
              <div className="space-y-6">
                {/* Sample Category 1: Pricing */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-indigo-700/80 uppercase tracking-wide">
                    Pricing
                  </h3>
                  <div className="space-y-4 pl-4">
                    <div className="space-y-1.5">
                      <p className="text-sm font-semibold text-slate-800/80">
                        How much does shipping cost?
                      </p>
                      <p className="text-sm text-slate-600/70 leading-relaxed">
                        Shipping starts at ₹49 and varies by region.
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-sm font-semibold text-slate-800/80">
                        Do you offer refunds?
                      </p>
                      <p className="text-sm text-slate-600/70 leading-relaxed">
                        Yes, we provide a full refund within 7 days of delivery if your order arrives damaged or incorrect.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sample Category 2: General */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-indigo-700/80 uppercase tracking-wide">
                    General
                  </h3>
                  <div className="space-y-4 pl-4">
                    <div className="space-y-1.5">
                      <p className="text-sm font-semibold text-slate-800/80">
                        What's your usual delivery time?
                      </p>
                      <p className="text-sm text-slate-600/70 leading-relaxed">
                        Most orders are delivered within 3–5 business days across India.
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-sm font-semibold text-slate-800/80">
                        Can I reschedule my delivery?
                      </p>
                      <p className="text-sm text-slate-600/70 leading-relaxed">
                        Yes, you can reschedule once before dispatch by contacting our support team.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative border-b border-gray-200/50 bg-white/40 backdrop-blur-md py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How it works</h2>
            <p className="text-lg text-gray-600 mb-12">
              Three simple steps to your professional FAQ page
            </p>
          </div>
          <div className="mx-auto max-w-5xl">
            <div className="grid gap-8 sm:grid-cols-3">
              <div className="relative group">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 mb-4 transition-all duration-300 group-hover:bg-indigo-200 group-hover:scale-110 group-hover:shadow-md">
                  <span className="text-xl font-semibold transition-transform duration-300 group-hover:scale-110">1</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 transition-colors duration-300 group-hover:text-indigo-700">
                  Paste your chats
                </h3>
                <p className="text-sm text-gray-600">
                  Copy and paste customer messages from WhatsApp, email, support tickets, or any chat platform.
                </p>
              </div>
              <div className="relative group">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 mb-4 transition-all duration-300 group-hover:bg-indigo-200 group-hover:scale-110 group-hover:shadow-md">
                  <span className="text-xl font-semibold transition-transform duration-300 group-hover:scale-110">2</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 transition-colors duration-300 group-hover:text-indigo-700">
                  Askless extracts FAQs
                </h3>
                <p className="text-sm text-gray-600">
                  Our AI analyzes your messages, identifies distinct questions, and organizes them into logical categories.
                </p>
              </div>
              <div className="relative group">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 mb-4 transition-all duration-300 group-hover:bg-indigo-200 group-hover:scale-110 group-hover:shadow-md">
                  <span className="text-xl font-semibold transition-transform duration-300 group-hover:scale-110">3</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 transition-colors duration-300 group-hover:text-indigo-700">
                  Edit & share
                </h3>
                <p className="text-sm text-gray-600">
                  Refine the generated FAQ, then share a clean, professional link with your customers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Built For Section */}
      <section className="relative border-b border-gray-200/50 bg-gradient-to-b from-white/50 to-indigo-100/40 backdrop-blur-md py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Built for</h2>
            <p className="text-lg text-gray-600">
              Perfect for solo creators and small teams
            </p>
          </div>
          <div className="mx-auto max-w-5xl">
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/30 bg-white/40 backdrop-blur-xl p-6 shadow-lg shadow-black/5 ring-1 ring-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:scale-[1.03] hover:border-white/50 hover:bg-white/50 cursor-pointer">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 transition-colors duration-300 hover:text-indigo-700">
                  Freelancers
                </h3>
                <p className="text-sm text-gray-600">
                  Stop answering the same questions repeatedly. Create a professional FAQ that handles common inquiries automatically.
                </p>
              </div>
              <div className="rounded-2xl border border-white/30 bg-white/40 backdrop-blur-xl p-6 shadow-lg shadow-black/5 ring-1 ring-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:scale-[1.03] hover:border-white/50 hover:bg-white/50 cursor-pointer">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 transition-colors duration-300 hover:text-indigo-700">
                  Coaches & Trainers
                </h3>
                <p className="text-sm text-gray-600">
                  Turn client questions into a comprehensive resource. Share your FAQ to reduce back-and-forth and focus on coaching.
                </p>
              </div>
              <div className="rounded-2xl border border-white/30 bg-white/40 backdrop-blur-xl p-6 shadow-lg shadow-black/5 ring-1 ring-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:scale-[1.03] hover:border-white/50 hover:bg-white/50 cursor-pointer">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 transition-colors duration-300 hover:text-indigo-700">
                  SaaS Founders
                </h3>
                <p className="text-sm text-gray-600">
                  Build a help center in minutes, not days. Perfect for early-stage products that need documentation fast.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-white/60 backdrop-blur-md py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-sm text-gray-600">
              Made by <span className="font-medium text-gray-900">Amlan</span>
            </div>
            <div className="flex items-center gap-6">
              <Link
                href="https://github.com"
                className="text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                GitHub
              </Link>
              <Link
                href="https://twitter.com"
                className="text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                Twitter
              </Link>
            </div>
            <div className="text-xs text-gray-500">
              Powered by{" "}
              <span className="font-medium">21st.dev</span>, Next.js, Groq
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
