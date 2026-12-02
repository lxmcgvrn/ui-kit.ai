import rehypeShikiFromHighlighter from '@shikijs/rehype/core'

import { codeOptions, highlighter } from './shiki.mjs'

/** Code fences, highlighted at compile time; `title="…"` lands on `pre`. */
export default function rehypeCode() {
  const transform = highlighter.then((shiki) =>
    rehypeShikiFromHighlighter(shiki, {
      ...codeOptions,
      parseMetaString: (meta) => ({ title: /title="([^"]*)"/.exec(meta)?.[1] }),
    })
  )

  /** @param {Parameters<Awaited<typeof transform>>} args The tree, file and callback. */
  return async (...args) => (await transform)(...args)
}
