'use client'

import { Button, CodeBlock, CodeBlockBody, CodeBlockHeader, CodeBlockTitle } from '@ui-kit.ai/components'
import { LucideRotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'

const SOURCE = `// Fast doubling: halving n each step takes O(log n) steps.
export function fibonacci(n: bigint): bigint {
  return pair(n)[0]
}

/** [fibonacci(n), fibonacci(n + 1)] */
function pair(n: bigint): [bigint, bigint] {
  if (n === 0n) return [0n, 1n]

  const [a, b] = pair(n / 2n)
  const even = a * (2n * b - a)
  const odd = a * a + b * b

  return n % 2n === 0n ? [even, odd] : [odd, even + odd]
}`

/** Characters per tick, near the pace of a model's output. */
const CHUNK = 4

export default function CodeBlockStreaming() {
  const [length, setLength] = useState(0)

  useEffect(() => {
    if (length >= SOURCE.length) return
    const timeout = setTimeout(() => {
      setLength(Math.min(length + CHUNK, SOURCE.length))
    }, 30)

    return () => {
      clearTimeout(timeout)
    }
  }, [length])

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>fibonacci.ts</CodeBlockTitle>
        <Button
          aria-label='Replay'
          isIcon
          onPress={() => {
            setLength(0)
          }}
          variant='tertiary'
        >
          <LucideRotateCcw />
        </Button>
      </CodeBlockHeader>
      <CodeBlockBody language='ts'>{SOURCE.slice(0, length)}</CodeBlockBody>
    </CodeBlock>
  )
}
