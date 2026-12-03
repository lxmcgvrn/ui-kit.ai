'use client'

import { CodeBlock, CodeBlockBody, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle, ToggleButton } from '@ui-kit.ai/components'
import { LucideWrapText } from 'lucide-react'
import { useState } from 'react'

/** 209 digits, from `fibonacciBig(1000)`. */
const OUTPUT =
  '43466557686937456435688527675040625802564660517371780402481729089536555417949051890403879840079255169295922593080322634775209689623239873322471161642996440906533187938298969649928516003704476137795166849228875n'

export default function CodeBlockWrap() {
  const [wrap, setWrap] = useState(true)

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>fibonacciBig(1000)</CodeBlockTitle>
        <ToggleButton
          aria-label='Wrap lines'
          isIcon
          isSelected={wrap}
          onChange={setWrap}
          variant='tertiary'
        >
          <LucideWrapText />
        </ToggleButton>
        <CodeBlockCopyButton />
      </CodeBlockHeader>
      <CodeBlockBody wrap={wrap}>{OUTPUT}</CodeBlockBody>
    </CodeBlock>
  )
}
