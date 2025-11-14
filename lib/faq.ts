/**
 * Core domain types and utilities for FAQ documents.
 */

export type FAQItem = {
  id: string; // unique ID for each Q&A pair
  question: string;
  answer: string;
};

export type FAQCategory = {
  id: string; // unique ID for the category
  name: string; // e.g., "Pricing", "Shipping"
  faqs: FAQItem[];
};

export type FAQDocument = {
  title: string; // e.g., "Frequently Asked Questions"
  description?: string; // optional subtitle or intro text
  categories: FAQCategory[];
};

/**
 * Creates an empty FAQ document with a default structure.
 * @param title - Optional title for the FAQ document. Defaults to "Frequently Asked Questions".
 * @returns A new FAQDocument with a single empty category named "General".
 */
export function createEmptyFAQDocument(title?: string): FAQDocument {
  return {
    title: title ?? "Frequently Asked Questions",
    description: undefined,
    categories: [
      {
        id: crypto.randomUUID(),
        name: "General",
        faqs: [],
      },
    ],
  };
}

/**
 * Normalizes an FAQ document by ensuring all categories and FAQ items have valid IDs.
 * Missing or empty string IDs are replaced with new UUIDs.
 * Existing valid IDs are preserved.
 * @param doc - The FAQ document to normalize.
 * @returns A new normalized FAQDocument with all IDs guaranteed to be non-empty strings.
 */
export function normalizeFAQDocument(doc: FAQDocument): FAQDocument {
  return {
    ...doc,
    categories: doc.categories.map((category) => ({
      ...category,
      id: category.id && category.id.trim() !== "" ? category.id : crypto.randomUUID(),
      faqs: category.faqs.map((faq) => ({
        ...faq,
        id: faq.id && faq.id.trim() !== "" ? faq.id : crypto.randomUUID(),
      })),
    })),
  };
}

