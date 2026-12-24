import type { ReactNode } from "react";

/** A paragraph in a docs page. */
export function Paragraph({ children }: { children?: ReactNode }) {
  return <p className="not-last:mb-4">{children}</p>;
}
