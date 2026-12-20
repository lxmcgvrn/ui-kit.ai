import type { ReactNode } from 'react'

import { CodeBlock } from '@ui-kit.ai/components'
import { readFileSync } from 'node:fs'
import path from 'node:path'

import { hrefs } from '../../lib/hrefs'
import { ComponentPreviewTabs } from './component-preview-tabs'
import { formatExample } from './lib/format-example'

const COMPONENTS = path.join(process.cwd(), 'node_modules/@ui-kit.ai/components/src/components')
const WIDTHS = { lg: 'w-full max-w-lg', md: 'w-full max-w-md', sm: 'w-full max-w-sm' }

/** An example, with its source in the Code tab. */
export async function ComponentPreview({
    children,
    className = 'mb-12',
    name,
    width,
}: {
    children: ReactNode
    className?: string
    name: string
    /** The width the example fills, for one that takes its parent's width. */
    width?: keyof typeof WIDTHS
}) {
    const file = `${name.replace('/', '/examples/')}.tsx`
    const source = readFileSync(path.join(COMPONENTS, file), 'utf8')

    return (
        <ComponentPreviewTabs
            className={className}
            code={<CodeBlock language='tsx'>{await formatExample(source)}</CodeBlock>}
            component={width == null ? children : <div className={WIDTHS[width]}>{children}</div>}
            href={hrefs.githubComponentUrl(file)}
            source={source}
        />
    )
}
