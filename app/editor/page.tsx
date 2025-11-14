"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FAQDocument } from "@/lib/faq";
import { loadFAQ, saveFAQ } from "@/lib/storage";
import { FAQEditor } from "@/components/faq/FAQEditor";
import { PageContainer } from "@/components/layout/PageContainer";

// Helper: Copy text to clipboard
async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof window === "undefined" || !navigator?.clipboard) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function EditorPage() {
  const [faqDoc, setFaqDoc] = useState<FAQDocument | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    const loadedDoc = loadFAQ();

    if (loadedDoc) {
      setFaqDoc(loadedDoc);
    } else {
      setError("No FAQ data found. Please go back and generate a FAQ first.");
    }

    setIsLoading(false);
  }, []);

  // Helper: Generate public FAQ URL
  const getPublicUrl = (doc: FAQDocument | null): string => {
    if (!doc || typeof window === "undefined") return "";
    const encoded = encodeURIComponent(JSON.stringify(doc));
    return `${window.location.origin}/view?data=${encoded}`;
  };

  const handleViewPublic = () => {
    if (!faqDoc) return;
    const publicUrl = getPublicUrl(faqDoc);
    if (publicUrl) {
      router.push(`/view?data=${encodeURIComponent(JSON.stringify(faqDoc))}`);
    }
  };

  const handleChange = (updated: FAQDocument) => {
    setFaqDoc(updated);
    saveFAQ(updated);
  };

  const handleCopyLink = async () => {
    const publicUrl = getPublicUrl(faqDoc);
    if (!publicUrl) return;

    const success = await copyToClipboard(publicUrl);
    if (success) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleCopyEmbed = async () => {
    const publicUrl = getPublicUrl(faqDoc);
    if (!publicUrl) return;

    const embedCode = `<iframe src="${publicUrl}" style="width:100%;max-width:800px;height:500px;border:0;border-radius:16px;overflow:hidden;" loading="lazy"></iframe>`;
    const success = await copyToClipboard(embedCode);
    if (success) {
      setCopiedEmbed(true);
      setTimeout(() => setCopiedEmbed(false), 2000);
    }
  };

  const handleCopyJson = async () => {
    if (!faqDoc || typeof window === "undefined") return;

    const jsonString = JSON.stringify(faqDoc, null, 2);
    const success = await copyToClipboard(jsonString);
    if (success) {
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    }
  };

  const handleDownloadJson = () => {
    if (!faqDoc || typeof window === "undefined") return;

    const jsonString = JSON.stringify(faqDoc, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "faq.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <PageContainer title="Edit FAQ" subtitle="Edit your questions, answers, and categories.">
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <p className="text-gray-600">Loading...</p>
        </div>
      )}

      {error && !isLoading && (
        <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-6 text-center">
          <p className="text-gray-700">{error}</p>
          <button
            onClick={() => router.push("/")}
            className="rounded-md bg-blue-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            type="button"
          >
            Back to home
          </button>
        </div>
      )}

      {faqDoc && !isLoading && (
        <>
          <FAQEditor
            doc={faqDoc}
            onChange={handleChange}
            onViewPublic={handleViewPublic}
          />

          {/* Share FAQ Panel */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-sm p-4 shadow-sm md:p-6">
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Share your FAQ</h2>
                <p className="mt-1 text-sm text-gray-600">
                  Use this link or embed snippet to add your Askless FAQ to any website.
                </p>
              </div>

              {/* Public Link Row */}
              <div className="space-y-2">
                <label htmlFor="public-link" className="block text-xs font-medium uppercase tracking-wide text-slate-500">
                  Public FAQ Link
                </label>
                <div className="flex gap-2">
                  <input
                    id="public-link"
                    type="text"
                    readOnly
                    value={getPublicUrl(faqDoc)}
                    className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    placeholder="Your public FAQ link will appear here"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    type="button"
                  >
                    {copiedLink ? "Copied!" : "Copy link"}
                  </button>
                </div>
              </div>

              {/* Embed Code Row */}
              <div className="space-y-2">
                <label htmlFor="embed-code" className="block text-xs font-medium uppercase tracking-wide text-slate-500">
                  Embed as iframe
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <textarea
                    id="embed-code"
                    readOnly
                    rows={3}
                    value={
                      getPublicUrl(faqDoc)
                        ? `<iframe src="${getPublicUrl(faqDoc)}" style="width:100%;max-width:800px;height:500px;border:0;border-radius:16px;overflow:hidden;" loading="lazy"></iframe>`
                        : ""
                    }
                    className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none font-mono"
                    placeholder="Embed code will appear here"
                  />
                  <button
                    onClick={handleCopyEmbed}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:self-start"
                    type="button"
                  >
                    {copiedEmbed ? "Copied!" : "Copy code"}
                  </button>
                </div>
              </div>

              {/* JSON Export Section */}
              <div className="mt-6 space-y-2 border-t border-slate-200 pt-4">
                <label className="block text-xs font-medium uppercase tracking-wide text-slate-500">
                  Export FAQ as JSON
                </label>
                <p className="text-xs text-slate-500">
                  Download or copy the raw FAQ JSON for use in websites, apps, or integrations.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleCopyJson}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
                    type="button"
                  >
                    {copiedJson ? "Copied!" : "Copy JSON"}
                  </button>
                  <button
                    onClick={handleDownloadJson}
                    className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
                    type="button"
                  >
                    Download JSON
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </PageContainer>
  );
}

