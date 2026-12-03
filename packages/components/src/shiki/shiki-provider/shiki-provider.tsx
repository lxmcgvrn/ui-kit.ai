'use client'

import type { ReactNode } from 'react'

import { useCallback, useSyncExternalStore } from 'react'

import type { LineHighlighter, ShikiThemes } from '../lib/highlight'

import { CodeHighlighterContext } from '../../components/lib/code-highlighter'
import { DEFAULT_THEMES, findLineHighlighter, getLineHighlighters, loadHighlighter, subscribe } from '../lib/highlight'

const NONE: ReadonlyMap<string, LineHighlighter> = new Map()

export interface ShikiProviderProps {
  /** Highlights every `CodeBlockBody`, `CodeInline` and `Markdown` inside. */
  children: ReactNode

  /** Any of Shiki's bundled themes, one per color scheme. Defaults to GitHub's. */
  themes?: ShikiThemes
}

/** Highlights code in the browser with Shiki, loading each language on first use. */
export function ShikiProvider({ children, themes = DEFAULT_THEMES }: ShikiProviderProps) {
  const { dark, light } = themes
  // Nothing has loaded on the server, so hydration sees plain code on both sides.
  const ready = useSyncExternalStore(subscribe, getLineHighlighters, () => NONE)

  const highlight = useCallback(
    (code: string, language: string) => {
      const highlightLines = findLineHighlighter(ready, language, { dark, light })
      if (highlightLines != null) return highlightLines(code)

      // Loads once, even if it fails; a failed load leaves the code plain.
      loadHighlighter(language, { dark, light }).catch(() => undefined)

      return undefined
    },
    [ready, dark, light]
  )

  return <CodeHighlighterContext value={highlight}>{children}</CodeHighlighterContext>
}
ShikiProvider.displayName = 'ShikiProvider'
