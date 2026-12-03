'use client'

import { CodeBlock, CodeBlockBody, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from '@ui-kit.ai/components'

const TRACE = `RangeError: Maximum call stack size exceeded
    at fibonacci (fibonacci.ts:1:26)
    at fibonacci (fibonacci.ts:4:10)
    at fibonacci (fibonacci.ts:4:10)
    at fibonacci (fibonacci.ts:4:10)`

export default function CodeBlockError() {
  return (
    <CodeBlock intent='error'>
      <CodeBlockHeader>
        <CodeBlockTitle>fibonacci(100_000)</CodeBlockTitle>
        <CodeBlockCopyButton />
      </CodeBlockHeader>
      <CodeBlockBody>{TRACE}</CodeBlockBody>
    </CodeBlock>
  )
}
