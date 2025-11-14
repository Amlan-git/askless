/**
 * Generic section wrapper component for grouping related content.
 */

import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Section provides a simple wrapper for grouping related content with consistent spacing.
 */
export function Section({ children, className = "" }: SectionProps) {
  return (
    <section className={`space-y-4 ${className}`.trim()}>{children}</section>
  );
}

