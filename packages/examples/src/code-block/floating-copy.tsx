'use client'

import { CodeBlock, CodeBlockBody, CodeBlockCopyButton } from '@ui-kit.ai/components'

export default function CodeBlockFloatingCopy() {
  return (
    <CodeBlock>
      <CodeBlockCopyButton />
      <CodeBlockBody language='shell'>pnpm add @ui-kit.ai/components shiki</CodeBlockBody>
    </CodeBlock>
  )
}
