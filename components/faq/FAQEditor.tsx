/**
 * FAQEditor component for editing the full FAQ document structure.
 */

import { FAQDocument, FAQCategory, FAQItem } from "@/lib/faq";
import { CategoryEditor } from "./CategoryEditor";

interface FAQEditorProps {
  doc: FAQDocument;
  onChange: (updated: FAQDocument) => void;
  onViewPublic: () => void;
}

/**
 * FAQEditor renders the main editor interface for managing an entire FAQ document.
 * Provides inputs for title and description, and a list of CategoryEditor components.
 */
export function FAQEditor({ doc, onChange, onViewPublic }: FAQEditorProps) {
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({
      ...doc,
      title: e.target.value,
    });
  };

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange({
      ...doc,
      description: e.target.value,
    });
  };

  const handleCategoryChange = (updatedCategory: FAQCategory) => {
    const updatedCategories = doc.categories.map((category) =>
      category.id === updatedCategory.id ? updatedCategory : category
    );
    onChange({
      ...doc,
      categories: updatedCategories,
    });
  };

  const handleCategoryDelete = (categoryId: string) => {
    const updatedCategories = doc.categories.filter(
      (category) => category.id !== categoryId
    );
    onChange({
      ...doc,
      categories: updatedCategories,
    });
  };

  const handleAddCategory = () => {
    const newCategory: FAQCategory = {
      id: crypto.randomUUID(),
      name: "New Category",
      faqs: [],
    };
    onChange({
      ...doc,
      categories: [...doc.categories, newCategory],
    });
  };

  const handleAddQuestion = (categoryId: string) => {
    const newQuestion: FAQItem = {
      id: crypto.randomUUID(),
      question: "",
      answer: "",
    };

    const updatedCategories = doc.categories.map((category) =>
      category.id === categoryId
        ? { ...category, faqs: [...category.faqs, newQuestion] }
        : category
    );

    onChange({
      ...doc,
      categories: updatedCategories,
    });
  };

  return (
    <div className="space-y-6">
      {/* Title and Description */}
      <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <div>
          <label htmlFor="faq-title" className="block text-sm font-medium text-gray-700 mb-1">
            FAQ Title
          </label>
          <input
            id="faq-title"
            type="text"
            value={doc.title}
            onChange={handleTitleChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-base font-semibold focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            placeholder="Enter FAQ title..."
          />
        </div>

        <div>
          <label
            htmlFor="faq-description"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Description (optional)
          </label>
          <textarea
            id="faq-description"
            value={doc.description || ""}
            onChange={handleDescriptionChange}
            rows={2}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-y"
            placeholder="Add a description for your FAQ..."
          />
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-4">
        {doc.categories.length > 0 ? (
          doc.categories.map((category) => (
            <CategoryEditor
              key={category.id}
              category={category}
              onChange={handleCategoryChange}
              onDelete={() => handleCategoryDelete(category.id)}
              onAddQuestion={() => handleAddQuestion(category.id)}
            />
          ))
        ) : (
          <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
            <p className="text-sm text-gray-500">
              No categories yet. Click "Add category" to get started.
            </p>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleAddCategory}
          className="flex-1 rounded-md border border-dashed border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:border-blue-500 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          type="button"
        >
          + Add category
        </button>
        <button
          onClick={onViewPublic}
          className="flex-1 rounded-md bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          type="button"
        >
          View public FAQ
        </button>
      </div>
    </div>
  );
}

