/**
 * localStorage helpers for persisting FAQ documents.
 */

import { FAQDocument } from "./faq";

const FAQ_STORAGE_KEY = "askless_faq_document";

/**
 * Saves an FAQ document to localStorage.
 * @param doc - The FAQ document to save.
 */
export function saveFAQ(doc: FAQDocument): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(FAQ_STORAGE_KEY, JSON.stringify(doc));
  } catch (e) {
    console.error("Failed to save FAQ to localStorage", e);
  }
}

/**
 * Loads an FAQ document from localStorage.
 * @returns The parsed FAQ document, or null if not found or if parsing fails.
 */
export function loadFAQ(): FAQDocument | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(FAQ_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as FAQDocument;
  } catch (e) {
    console.error("Failed to load FAQ from localStorage", e);
    return null;
  }
}

