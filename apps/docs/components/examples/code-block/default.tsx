'use client'

import { CodeBlock, CodeBlockBody, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from '@ui-kit.ai/components'

const SOURCE = `export function fibonacci(n: number): number {
  if (n < 2) return n

  return fibonacci(n - 1) + fibonacci(n - 2)
}`

export default function CodeBlockDefault() {
  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>fibonacci.ts</CodeBlockTitle>
        <CodeBlockCopyButton />
      </CodeBlockHeader>
      <CodeBlockBody language='ts'>{SOURCE}</CodeBlockBody>
    </CodeBlock>
  )
}
