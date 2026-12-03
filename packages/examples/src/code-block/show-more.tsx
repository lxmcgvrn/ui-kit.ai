'use client'

import { Button, CodeBlock, CodeBlockBody, CodeBlockCopyButton, CodeBlockFooter } from '@ui-kit.ai/components'
import { useState } from 'react'

/** The first 100 Fibonacci numbers, one `fibonacci(n) = value` per line. */
function sequence() {
  const lines: string[] = []
  let previous = 0n
  let current = 1n
  for (let n = 0; n < 100; n++) {
    lines.push(`fibonacci(${String(n)}) = ${String(previous)}`)
    const next = previous + current
    previous = current
    current = next
  }

  return lines.join('\n')
}

const SEQUENCE = sequence()

export default function CodeBlockShowMore() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <CodeBlock>
      <CodeBlockCopyButton />
      {/* Collapsed, the body caps its height and scrolls; expanded, it allows more. */}
      <CodeBlockBody className={isExpanded ? 'max-h-120' : 'max-h-48'}>{SEQUENCE}</CodeBlockBody>
      <CodeBlockFooter className='justify-center'>
        <Button
          onPress={() => {
            setIsExpanded(!isExpanded)
          }}
          variant='tertiary'
        >
          {isExpanded ? 'Show less' : 'Show more'}
        </Button>
      </CodeBlockFooter>
    </CodeBlock>
  )
}
