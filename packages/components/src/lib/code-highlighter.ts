import type { ReactNode } from 'react'

import { createContext, createElement, Fragment, use } from 'react'

import { splitLines } from './split-lines'

/** One node per line, or `undefined` while the language loads. */
export type CodeHighlighter = (code: string, language: string) => ReactNode[] | undefined

/** Set by a highlighter provider, such as `ShikiProvider`. */
export const CodeHighlighterContext = createContext<CodeHighlighter | null>(null)
CodeHighlighterContext.displayName = 'CodeHighlighterContext'

/** Highlights `code` with the nearest provider. Without one, the lines stay plain. */
export function useHighlightedLines(code: string, language?: string): ReactNode[] {
  const highlight = use(CodeHighlighterContext)
  const highlighted = highlight == null || language == null ? undefined : highlight(code, language)

  return highlighted ?? splitLines(code)
}

/** Keys lines by position, with newlines between so copies stay multi-line. */
export function joinLines(lines: ReactNode[]): ReactNode[] {
  // A highlighter can reuse one node across lines, so its own key can repeat.
  return lines.map((line, index) => createElement(Fragment, { key: index }, index > 0 && '\n', line))
}
