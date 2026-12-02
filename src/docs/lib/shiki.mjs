import { createHighlighter } from 'shiki'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'

/** On `globalThis`: Next dev re-runs server modules after every edit. */
const cache = /** @type {typeof globalThis & { shiki?: ReturnType<typeof createHighlighter> }} */ (globalThis)

/** One highlighter for code fences, demo source and prop types. */
export const highlighter = (cache.shiki ??= createHighlighter({
  // The JS engine starts faster than Oniguruma's WASM, with the same output.
  engine: createJavaScriptRegexEngine(),
  langs: ['css', 'shell', 'ts', 'tsx'],
  themes: ['github-light', 'github-dark'],
}))

/** Both themes in one `light-dark()` color, picked by the page's `color-scheme`. */
export const codeOptions = /** @type {const} */ ({
  colorsRendering: 'none',
  defaultColor: 'light-dark()',
  themes: { dark: 'github-dark', light: 'github-light' },
})
