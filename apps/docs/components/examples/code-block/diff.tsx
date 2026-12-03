'use client'

import type { CodeBlockLineProps } from '@ui-kit.ai/components'

import {
  CodeBlock,
  CodeBlockBody,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  useHighlightedLines,
} from '@ui-kit.ai/components'

const LINES: [CodeBlockLineProps['variant'], string][] = [
  ['default', 'export function fibonacci(n: number): number {'],
  ['removed', '  if (n < 2) return n'],
  ['removed', ''],
  ['removed', '  return fibonacci(n - 1) + fibonacci(n - 2)'],
  ['added', '  let previous = 0'],
  ['added', '  let current = 1'],
  ['added', '  for (let step = 0; step < n; step++) {'],
  ['added', '    const next = previous + current'],
  ['added', '    previous = current'],
  ['added', '    current = next'],
  ['added', '  }'],
  ['added', ''],
  ['added', '  return previous'],
  ['default', '}'],
]

export default function CodeBlockDiff() {
  // Highlight the lines together, so each continues from the one before.
  const lines = useHighlightedLines(LINES.map(([, text]) => text).join('\n'), 'ts')

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>fibonacci.ts</CodeBlockTitle>
        <CodeBlockCopyButton />
      </CodeBlockHeader>
      <CodeBlockBody>
        {lines.map((line, index) => (
          <CodeBlockLine
            key={index}
            variant={LINES[index]?.[0]}
          >
            {line}
          </CodeBlockLine>
        ))}
      </CodeBlockBody>
    </CodeBlock>
  )
}
