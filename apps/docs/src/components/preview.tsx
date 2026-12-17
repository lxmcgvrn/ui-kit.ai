import type { ReactNode } from 'react'

import { CodeBlock } from '@ui-kit.ai/components'
import { readFileSync } from 'node:fs'
import path from 'node:path'

import { Code } from './code'

const COMPONENTS = path.join(process.cwd(), 'node_modules/@ui-kit.ai/components/src/components')

/** An example, with its source in the Code tab. */
export function Preview({
    children,
    className = 'mb-12',
    name,
}: {
    children: ReactNode
    className?: string
    name: string
}) {
    const file = `${name.replace('/', '/examples/')}.tsx`
    const source = readFileSync(path.join(COMPONENTS, file), 'utf8')

    return (
        <Code
            className={className}
            code={<CodeBlock language='tsx'>{source.replace(/^'use client'\n\n/, '')}</CodeBlock>}
            component={children}
        />
    )
}
