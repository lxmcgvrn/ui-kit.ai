import type { ReactNode } from 'react'

import { CodeBlock } from '@ui-kit.ai/components'
import { readFileSync } from 'node:fs'
import path from 'node:path'

import { hrefs } from '../../lib/hrefs'
import { ComponentPreviewTabs } from './component-preview-tabs'
import { formatExample } from './lib/format-example'

const COMPONENTS = path.join(process.cwd(), 'node_modules/@ui-kit.ai/components/src/components')

/** An example, with its source in the Code tab. */
export async function ComponentPreview({
    children,
    name,
}: {
    /** The `ComponentPreviewCanvas` the example is shown in. */
    children: ReactNode
    name: string
}) {
    const file = `${name.replace('/', '/examples/')}.tsx`
    const source = readFileSync(path.join(COMPONENTS, file), 'utf8')

    return (
        <ComponentPreviewTabs
            code={<CodeBlock language='tsx'>{await formatExample(source)}</CodeBlock>}
            href={hrefs.githubComponentUrl(file)}
            source={source}
        >
            {children}
        </ComponentPreviewTabs>
    )
}
