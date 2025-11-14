/**
 * Reusable page container component for consistent layout across pages.
 */

import { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

/**
 * PageContainer provides a consistent layout wrapper for all pages.
 * Centers content with a max width, provides full-height layout, and handles title/subtitle rendering.
 */
export function PageContainer({ children, title, subtitle }: PageContainerProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-3xl px-4 py-8">
        {(title || subtitle) && (
          <header className="mb-8 space-y-2">
            {title && <h1 className="text-3xl font-bold text-gray-900">{title}</h1>}
            {subtitle && <p className="text-lg text-gray-600">{subtitle}</p>}
          </header>
        )}
        <main>{children}</main>
      </div>
    </div>
  );
}

