'use client'

import {
  CodeBlock,
  CodeBlockBody,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  useHighlightedLines,
} from '@ui-kit.ai/components'

const SOURCE = `const cache = new Map<number, number>()

export function fibonacci(n: number): number {
  if (n < 2) return n

  const cached = cache.get(n)
  if (cached !== undefined) return cached

  const result = fibonacci(n - 1) + fibonacci(n - 2)
  cache.set(n, result)

  return result
}`

/** The lines that read and fill the cache, 1-based like the line numbers. */
const CACHE_LINES = new Set([1, 6, 7, 10])

export default function CodeBlockHighlightedLines() {
  const lines = useHighlightedLines(SOURCE, 'ts')

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>fibonacci.ts</CodeBlockTitle>
        <CodeBlockCopyButton />
      </CodeBlockHeader>
      <CodeBlockBody lineNumbers>
        {lines.map((line, index) => (
          <CodeBlockLine
            key={index}
            variant={CACHE_LINES.has(index + 1) ? 'highlighted' : 'default'}
          >
            {line}
          </CodeBlockLine>
        ))}
      </CodeBlockBody>
    </CodeBlock>
  )
}
