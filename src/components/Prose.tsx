import type { ReactNode } from "react";

/** Narrow column for long-form text. */
export function Prose({ children }: { children: ReactNode }) {
  return <div className="prose-doc mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">{children}</div>;
}
