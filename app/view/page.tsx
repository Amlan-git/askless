"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FAQDocument } from "@/lib/faq";
import { FAQView } from "@/components/faq/FAQView";
import { loadFAQ } from "@/lib/storage";
import { PageContainer } from "@/components/layout/PageContainer";

function ViewPageContent() {
  const [faqDoc, setFaqDoc] = useState<FAQDocument | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    // Try to read from URL query parameter first
    const dataParam = searchParams.get("data");

    if (dataParam) {
      try {
        const decoded = decodeURIComponent(dataParam);
        const parsed = JSON.parse(decoded) as FAQDocument;

        // Basic validation
        if (
          typeof parsed === "object" &&
          parsed !== null &&
          "title" in parsed &&
          "categories" in parsed &&
          Array.isArray(parsed.categories)
        ) {
          setFaqDoc(parsed);
        } else {
          setError("Invalid FAQ data in the URL.");
        }
      } catch (e) {
        setError("Invalid FAQ data in the URL.");
      }
    } else {
      // Fallback to localStorage
      const loadedDoc = loadFAQ();
      if (loadedDoc) {
        setFaqDoc(loadedDoc);
      } else {
        setError("No FAQ data found.");
      }
    }

    setIsLoading(false);
  }, [searchParams]);

  return (
    <PageContainer>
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

      {faqDoc && !isLoading && <FAQView doc={faqDoc} />}
    </PageContainer>
  );
}

export default function ViewPage() {
  return (
    <Suspense
      fallback={
        <PageContainer>
          <div className="flex items-center justify-center py-12">
            <p className="text-gray-600">Loading...</p>
          </div>
        </PageContainer>
      }
    >
      <ViewPageContent />
    </Suspense>
  );
}

