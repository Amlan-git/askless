"use client";

import { useState } from "react";
import { FAQDocument, FAQItem } from "@/lib/faq";

interface FAQViewProps {
  doc: FAQDocument;
}

/**
 * FAQView renders a read-only FAQ document in a clean, shareable format.
 * Supports optional accordion-style toggling for answers.
 */
export function FAQView({ doc }: FAQViewProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleItem = (itemId: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }
      return next;
    });
  };

  const title = doc.title.trim() || "Frequently Asked Questions";

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="space-y-3">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">{title}</h1>
        {doc.description && (
          <p className="text-lg text-gray-600">{doc.description}</p>
        )}
      </header>

      {/* Categories */}
      <div className="space-y-6">
        {doc.categories.map((category) => (
          <section key={category.id} className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              {category.name}
            </h2>

            {category.faqs.length > 0 ? (
              <div className="space-y-3">
                {category.faqs.map((item) => (
                  <FAQItemView
                    key={item.id}
                    item={item}
                    isExpanded={expandedItems.has(item.id)}
                    onToggle={() => toggleItem(item.id)}
                  />
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic">No questions in this category.</p>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

/**
 * FAQItemView renders a single FAQ item with optional accordion behavior.
 */
function FAQItemView({
  item,
  isExpanded,
  onToggle,
}: {
  item: FAQItem;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
        type="button"
        aria-expanded={isExpanded}
      >
        <div className="flex items-center justify-between gap-4">
          <h3 className="flex-1 font-medium text-gray-900 sm:text-base">
            {item.question}
          </h3>
          <span className="flex-shrink-0 text-gray-400">
            {isExpanded ? "−" : "+"}
          </span>
        </div>
      </button>
      {isExpanded && (
        <div className="border-t border-gray-200 px-4 py-3">
          <p className="text-sm text-gray-700 leading-relaxed sm:text-base">
            {item.answer}
          </p>
        </div>
      )}
    </div>
  );
}

