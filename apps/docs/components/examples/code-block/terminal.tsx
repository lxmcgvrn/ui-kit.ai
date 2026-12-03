'use client'

import { CodeBlock, CodeBlockBody, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from '@ui-kit.ai/components'

const ESC = '\u001B'
const BOLD = `${ESC}[1m`
const DIM = `${ESC}[2m`
const GREEN = `${ESC}[32m`
const RED = `${ESC}[31m`
const RESET = `${ESC}[0m`
const YELLOW = `${ESC}[33m`

const OUTPUT = [
  `${BOLD}fibonacci(30)${RESET}`,
  '',
  `  loop      12,431,092 ${DIM}ops/s${RESET}   ${GREEN}fastest${RESET}`,
  `  memoised   2,904,377 ${DIM}ops/s${RESET}   ${YELLOW}4.28x slower${RESET}`,
  `  naive             93 ${DIM}ops/s${RESET}   ${RED}133,668x slower${RESET}`,
].join('\n')

export default function CodeBlockTerminal() {
  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>pnpm bench</CodeBlockTitle>
        <CodeBlockCopyButton />
      </CodeBlockHeader>
      <CodeBlockBody language='ansi'>{OUTPUT}</CodeBlockBody>
    </CodeBlock>
  )
}
