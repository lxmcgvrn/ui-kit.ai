import type { HighlightedProps } from "./highlighted";

import { loadHighlighter } from "./shiki";

/**
 * Highlights code in a server component, so the browser gets no Shiki.
 */
export async function Highlighted({ children, language }: HighlightedProps) {
  const highlight = await loadHighlighter(language);

  return highlight(children);
}
Highlighted.displayName = "Highlighted";
