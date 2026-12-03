'use client'

import { CodeBlock, CodeBlockBody, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from '@ui-kit.ai/components'

const SOURCE = `/** Exact for any \`n\`. Past \`fibonacci(78)\`, a \`number\` rounds. */
export function fibonacciBig(n: number): bigint {
  let previous = 0n
  let current = 1n
  for (let step = 0; step < n; step++) {
    const next = previous + current
    previous = current
    current = next
  }

  return previous
}`

export default function CodeBlockLineNumbers() {
  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>fibonacci.ts</CodeBlockTitle>
        <CodeBlockCopyButton />
      </CodeBlockHeader>
      <CodeBlockBody
        language='ts'
        lineNumbers
        startLine={15}
      >
        {SOURCE}
      </CodeBlockBody>
    </CodeBlock>
  )
}
