import type { ReactNode } from 'react'

import { CodeBlock } from '@/components/code-block'
import { DemoFrame } from '@/components/demo-frame'
import { codeOptions, highlighter } from '@/lib/shiki.mjs'
import { Tab, TabList, TabPanel, Tabs } from '@ui-kit.ai/components'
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

/** Renders a demo in a `Preview` tab and its source in a `Code` tab. */
export async function ComponentPreview({ children, mocks = false, name }: ComponentPreviewProps) {
  const source = await readFile(path.join(EXAMPLES_DIR, `${name}.tsx`), 'utf8')
  const html = (await highlighter).codeToHtml(source.trim(), { ...codeOptions, lang: 'tsx' })

  return (
    <Tabs className='my-4'>
      <TabList
        aria-label={`${name} example`}
        className='mb-2'
      >
        <Tab id='preview'>Preview</Tab>
        <Tab id='code'>Code</Tab>
      </TabList>
      <TabPanel id='preview'>
        <DemoFrame mocks={mocks}>{children}</DemoFrame>
      </TabPanel>
      <TabPanel id='code'>
        <CodeBlock>
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </CodeBlock>
      </TabPanel>
    </Tabs>
  )
}
