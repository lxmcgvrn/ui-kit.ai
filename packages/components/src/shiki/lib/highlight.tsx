import type { CSSProperties, ReactElement, ReactNode } from 'react'
import type { BundledLanguage, BundledTheme, GrammarState, Highlighter, SpecialLanguage, ThemedTokenWithVariants, TokenStyles } from 'shiki'

import { Fragment } from 'react'
import { bundledLanguages, createJavaScriptRegexEngine, getSingletonHighlighter } from 'shiki'
import { codeToTokensBase, codeToTokensWithThemes, getTokenStyleObject, isSpecialLang } from 'shiki/core'

import { splitLines } from '../../components/lib/split-lines'

/** Highlights a whole block, a node per line, reusing lines that haven't changed. */
export type LineHighlighter = (code: string) => ReactElement[]

/** A Shiki theme for each color scheme. Pass one theme twice to ignore the scheme. */
export interface ShikiThemes {
  dark: BundledTheme
  light: BundledTheme
}

interface HighlightedLine extends LineStart {
  node: ReactElement
}

/** A line's cache key: the line above it, or a block's top. */
interface LineStart {
  /** The grammar's state at the end of the line above, if it has one. */
  grammarState?: GrammarState
}

type ShikiLanguage = BundledLanguage | SpecialLanguage

export const DEFAULT_THEMES: ShikiThemes = { dark: 'github-dark', light: 'github-light' }

/** Lines this long or longer stay plain: a span per token would swamp the page. */
const MAX_TOKENIZED_LINE_LENGTH = 2000

/** Versions kept per line: enough for streaming, bounded for long chats. */
const VERSIONS_PER_LINE = 8

/** Every block's first line shares one cache, so it keeps a page's worth. */
const FIRST_LINE_VERSIONS = 256

/** Starts faster than Oniguruma's WASM, with the same output. */
const engine = createJavaScriptRegexEngine()

/** Kept when they fail, so a broken load doesn't retry on every render. */
const loads = new Map<string, Promise<LineHighlighter>>()

/** Replaced, not mutated, so each load is a new snapshot. */
let lineHighlighters: ReadonlyMap<string, LineHighlighter> = new Map()

const listeners = new Set<() => void>()

interface TokenizeOptions {
  grammarState?: GrammarState
  language: ShikiLanguage
  themes: ShikiThemes
}

/** The line highlighter for `language` and `themes`, if it has loaded. */
export function findLineHighlighter(
  ready: ReadonlyMap<string, LineHighlighter>,
  language: string,
  themes: ShikiThemes
): LineHighlighter | undefined {
  return ready.get(keyOf(toShikiLanguage(language), themes))
}

/** Shiki's shared instance, with `langs` and `themes` loaded into it. */
export function getHighlighter(options: { langs?: ShikiLanguage[]; themes?: BundledTheme[] } = {}): Promise<Highlighter> {
  return getSingletonHighlighter({ engine, ...options })
}

/** Every line highlighter loaded so far, for `useSyncExternalStore`. */
export function getLineHighlighters(): ReadonlyMap<string, LineHighlighter> {
  return lineHighlighters
}

/** Highlights in one pass, for server components. Plain if Shiki can't load. */
export async function highlight(code: string, language: string, themes = DEFAULT_THEMES): Promise<ReactNode[]> {
  try {
    await loadHighlighter(language, themes)
  } catch {
    return splitLines(code)
  }

  // Uncached, so each call returns nodes of its own.
  const { lines } = tokenize(await getHighlighter(), splitLines(code).join('\n'), { language: toShikiLanguage(language), themes })

  return lines.map(renderLine)
}

/** Loads the grammar and themes, then publishes a line highlighter for them. */
export function loadHighlighter(language: string, themes = DEFAULT_THEMES): Promise<LineHighlighter> {
  const shikiLanguage = toShikiLanguage(language)
  const key = keyOf(shikiLanguage, themes)

  let load = loads.get(key)
  if (load == null) {
    load = getHighlighter({ langs: [shikiLanguage], themes: [themes.light, themes.dark] }).then((shiki) => {
      const lineHighlighter = createLineHighlighter(shiki, { language: shikiLanguage, themes })
      publish(key, lineHighlighter)

      return lineHighlighter
    })
    loads.set(key, load)
  }

  return load
}

/** Calls `listener` after each load. */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener)

  return () => listeners.delete(listener)
}

/** Caches each line under the line above it, so unchanged lines skip Shiki. */
function createLineHighlighter(shiki: Highlighter, { language, themes }: TokenizeOptions): LineHighlighter {
  const blockStart: LineStart = {}
  const versionsBelow = new WeakMap<LineStart, Map<string, HighlightedLine>>()

  function lineBelow(above: LineStart, text: string): HighlightedLine {
    const versions = versionsBelow.get(above) ?? new Map<string, HighlightedLine>()
    versionsBelow.set(above, versions)

    const line = versions.get(text) ?? highlightLine(text, above.grammarState)
    // A Map iterates in insertion order, so re-inserting marks this version newest.
    versions.delete(text)
    versions.set(text, line)
    const [oldest] = versions.keys()
    if (versions.size > (above === blockStart ? FIRST_LINE_VERSIONS : VERSIONS_PER_LINE) && oldest != null) versions.delete(oldest)

    return line
  }

  function highlightLine(text: string, grammarState: GrammarState | undefined): HighlightedLine {
    const { endState, lines } = tokenize(shiki, text, { grammarState, language, themes })

    return { grammarState: endState, node: renderLine(lines[0] ?? [], 0) }
  }

  return (code) => {
    let above = blockStart

    return splitLines(code).map((text) => {
      const line = lineBelow(above, text)
      above = line

      return line.node
    })
  }
}

/** Own keys, so `constructor` never loads as a grammar and breaks Shiki. */
function isBundled(language: string): language is BundledLanguage {
  return Object.hasOwn(bundledLanguages, language)
}

function keyOf(language: ShikiLanguage, { dark, light }: ShikiThemes): string {
  return `${language} ${light} ${dark}`
}

function publish(key: string, lineHighlighter: LineHighlighter) {
  lineHighlighters = new Map(lineHighlighters).set(key, lineHighlighter)
  for (const listener of listeners) listener()
}

/** A line's tokens as colored spans. */
function renderLine(tokens: ThemedTokenWithVariants[], index: number): ReactElement {
  return (
    <Fragment key={index}>
      {tokens.map(({ content, variants }, tokenIndex) => (
        <span
          key={tokenIndex}
          style={toStyle(variants)}
        >
          {content}
        </span>
      ))}
    </Fragment>
  )
}

/** One color, or a pair that follows `color-scheme`. Themes set both or neither. */
function toColor(light: string | undefined, dark: string | undefined): string | undefined {
  return light === dark ? light : `light-dark(${String(light)}, ${String(dark)})`
}

/** Each token's colors and font style, per theme, and the state after the code. */
function tokenize(shiki: Highlighter, code: string, { grammarState, language, themes }: TokenizeOptions) {
  const lines = codeToTokensWithThemes(
    shiki,
    code,
    {
      grammarState,
      lang: language,
      // One theme tokenizes once; a pair tokenizes twice.
      themes: themes.light === themes.dark ? { light: themes.light } : { dark: themes.dark, light: themes.light },
      tokenizeMaxLineLength: MAX_TOKENIZED_LINE_LENGTH,
    },
    // Core's tokenizer reads `ansi`; the highlighter's own method leaves it out.
    codeToTokensBase
  )

  return { endState: shiki.getLastGrammarState(lines), lines }
}

/** `ansi` and `text` need no grammar; names Shiki doesn't know become `text`. */
function toShikiLanguage(language: string): ShikiLanguage {
  const name = language.toLowerCase()
  if (isBundled(name) || isSpecialLang(name)) return name

  return 'text'
}

/** A token's look in both color schemes. One theme gives `light` alone. */
function toStyle({ light = {}, dark = light }: Record<string, TokenStyles>): CSSProperties {
  // Shiki turns each theme's font flags into CSS.
  const lightCss = getTokenStyleObject(light)
  const darkCss = getTokenStyleObject(dark)
  // A font style can't follow the scheme, so it shows when both themes agree.
  const shared = (property: string) => (lightCss[property] === darkCss[property] ? lightCss[property] : undefined)

  return {
    backgroundColor: toColor(light.bgColor, dark.bgColor),
    color: toColor(light.color, dark.color),
    fontStyle: shared('font-style'),
    fontWeight: shared('font-weight'),
    textDecoration: shared('text-decoration'),
  }
}
