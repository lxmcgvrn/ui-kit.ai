'use client'

import { CodeBlock, CodeBlockBody, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from '@ui-kit.ai/components'

const TRACE = `RangeError: Maximum call stack size exceeded
    at fibonacci (fibonacci.ts:1:26)
    at fibonacci (fibonacci.ts:4:10)
    at fibonacci (fibonacci.ts:4:10)
    at fibonacci (fibonacci.ts:4:10)`

export default function CodeBlockError() {
  return (
    <CodeBlock className='border-red-a4 text-red-12'>
      <CodeBlockHeader className='border-red-a4 text-red-11'>
        <CodeBlockTitle>fibonacci(100_000)</CodeBlockTitle>
        <CodeBlockCopyButton isDestructive />
      </CodeBlockHeader>
      <CodeBlockBody>{TRACE}</CodeBlockBody>
    </CodeBlock>
  )
}
