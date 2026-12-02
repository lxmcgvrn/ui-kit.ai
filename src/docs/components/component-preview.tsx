import type { ReactNode } from 'react'

import { CodeBlock } from '@/components/code-block'
import { DemoFrame } from '@/components/demo-frame'
import { codeOptions, highlighter } from '@/lib/shiki.mjs'
import { Card, Disclosure, DisclosureButton, DisclosurePanel } from '@ui-kit.ai/components'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

/** Examples live in this app, one directory per component. */
const EXAMPLES_DIR = path.join(process.cwd(), 'components', 'examples')

export interface ComponentPreviewProps {
  /** The rendered demo, imported from `@/components/examples/&lt;name>`. */
  children: ReactNode
  /** Wait for the MSW mock API before rendering the demo. */
  mocks?: boolean
  /** `&lt;component>/&lt;example>` — the demo's path under the examples root. */
  name: string
}

/** A demo in a card, its source folded below; the HTML holds both. */
export async function ComponentPreview({ children, mocks = false, name }: ComponentPreviewProps) {
  const source = await readFile(path.join(EXAMPLES_DIR, `${name}.tsx`), 'utf8')
  const html = (await highlighter).codeToHtml(source.trim(), { ...codeOptions, lang: 'tsx' })

  return (
    <Card className='my-6'>
      <DemoFrame mocks={mocks}>{children}</DemoFrame>

      <Disclosure className='border-default border-t'>
        <div className='p-1'>
          <DisclosureButton>
            <span className='group-expanded:hidden'>View code</span>
            <span className='group-expanded:inline hidden'>Hide code</span>
          </DisclosureButton>
        </div>
        <DisclosurePanel>
          <CodeBlock className='my-0 rounded-none border-0 border-t'>
            <div dangerouslySetInnerHTML={{ __html: html }} />
          </CodeBlock>
        </DisclosurePanel>
      </Disclosure>
    </Card>
  )
}
