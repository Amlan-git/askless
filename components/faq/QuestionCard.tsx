/**
 * QuestionCard component for editing a single FAQ item (question + answer).
 */

import { FAQItem } from "@/lib/faq";

interface QuestionCardProps {
  item: FAQItem;
  onChange: (updated: FAQItem) => void;
  onDelete: () => void;
}

/**
 * QuestionCard renders a card for editing a single FAQ item.
 * Provides inputs for question and answer, with a delete button.
 */
export function QuestionCard({ item, onChange, onDelete }: QuestionCardProps) {
  const handleQuestionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({
      ...item,
      question: e.target.value,
    });
  };

  const handleAnswerChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange({
      ...item,
      answer: e.target.value,
    });
  };

  return (
    <div className="relative rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <button
        onClick={onDelete}
        className="absolute right-4 top-4 text-sm font-medium text-red-600 transition-colors hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded px-2 py-1"
        type="button"
        aria-label="Delete question"
      >
        Delete
      </button>

      <div className="space-y-4 pr-20">
        <div>
          <label
            htmlFor={`question-${item.id}`}
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Question
          </label>
          <input
            id={`question-${item.id}`}
            type="text"
            value={item.question}
            onChange={handleQuestionChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            placeholder="Enter question..."
          />
        </div>

        <div>
          <label
            htmlFor={`answer-${item.id}`}
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Answer
          </label>
          <textarea
            id={`answer-${item.id}`}
            value={item.answer}
            onChange={handleAnswerChange}
            rows={4}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-y"
            placeholder="Enter answer..."
          />
        </div>
      </div>
    </div>
  );
}

