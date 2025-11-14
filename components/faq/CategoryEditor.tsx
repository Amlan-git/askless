/**
 * CategoryEditor component for editing a single FAQ category and its questions.
 */

import { FAQCategory, FAQItem } from "@/lib/faq";
import { QuestionCard } from "./QuestionCard";

interface CategoryEditorProps {
  category: FAQCategory;
  onChange: (updated: FAQCategory) => void;
  onDelete: () => void;
  onAddQuestion: () => void;
}

/**
 * CategoryEditor renders a card for editing a category and its FAQ items.
 * Provides input for category name, list of QuestionCard components, and action buttons.
 */
export function CategoryEditor({
  category,
  onChange,
  onDelete,
  onAddQuestion,
}: CategoryEditorProps) {
  const handleCategoryNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({
      ...category,
      name: e.target.value,
    });
  };

  const handleQuestionChange = (updatedItem: FAQItem) => {
    const updatedFaqs = category.faqs.map((item) =>
      item.id === updatedItem.id ? updatedItem : item
    );
    onChange({
      ...category,
      faqs: updatedFaqs,
    });
  };

  const handleQuestionDelete = (questionId: string) => {
    const updatedFaqs = category.faqs.filter((item) => item.id !== questionId);
    onChange({
      ...category,
      faqs: updatedFaqs,
    });
  };

  return (
    <div className="rounded-lg border border-gray-300 bg-gray-50 p-6 shadow-sm">
      <div className="mb-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <label
              htmlFor={`category-${category.id}`}
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Category
            </label>
            <input
              id={`category-${category.id}`}
              type="text"
              value={category.name}
              onChange={handleCategoryNameChange}
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              placeholder="Enter category name..."
            />
          </div>
          <button
            onClick={onDelete}
            className="mt-6 text-sm font-medium text-red-600 transition-colors hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded px-3 py-2 whitespace-nowrap"
            type="button"
            aria-label="Delete category"
          >
            Delete category
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-3">
          {category.faqs.length > 0 ? (
            category.faqs.map((item) => (
              <QuestionCard
                key={item.id}
                item={item}
                onChange={handleQuestionChange}
                onDelete={() => handleQuestionDelete(item.id)}
              />
            ))
          ) : (
            <p className="text-sm text-gray-500 italic">
              No questions in this category yet.
            </p>
          )}
        </div>

        <button
          onClick={onAddQuestion}
          className="w-full rounded-md border border-dashed border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:border-blue-500 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          type="button"
        >
          + Add question
        </button>
      </div>
    </div>
  );
}

