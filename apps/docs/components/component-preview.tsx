import type { ReactNode } from 'react'

import { DemoFrame } from '#components/demo-frame'
import { readExampleSource } from '#lib/examples'
import { Card, CodeBlock, CodeBlockBody, CodeBlockCopyButton, Disclosure, DisclosureButton, DisclosurePanel } from '@ui-kit.ai/components'
import { highlight } from '@ui-kit.ai/components/shiki'

export interface ComponentPreviewProps {
  /** The rendered demo, imported from `@ui-kit.ai/examples/&lt;name>`. */
  children: ReactNode
  /** `&lt;component>/&lt;example>` — the demo's path under the examples root. */
  name: string
}

/** A demo in a card, its source folded below; the HTML holds both. */
export async function ComponentPreview({ children, name }: ComponentPreviewProps) {
  const source = await readExampleSource(name)

  return (
    <Card className='my-6'>
      <DemoFrame>{children}</DemoFrame>

      <Disclosure className='border-neutral-a4 border-t'>
        <div className='p-1'>
          <DisclosureButton>
            <span className='group-expanded:hidden'>View code</span>
            <span className='group-expanded:inline hidden'>Hide code</span>
          </DisclosureButton>
        </div>
        <DisclosurePanel>
          <CodeBlock className='rounded-none border-0 border-t'>
            <CodeBlockCopyButton />
            <CodeBlockBody>{await highlight(source.trim(), 'tsx')}</CodeBlockBody>
          </CodeBlock>
        </DisclosurePanel>
      </Disclosure>
    </Card>
  )
}
