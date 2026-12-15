import type { ReactNode } from 'react'

import { readFileSync } from 'node:fs'
import path from 'node:path'

import { Code } from './code'

const EXAMPLES = path.join(process.cwd(), 'node_modules/@ui-kit.ai/examples/src')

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
    const source = readFileSync(path.join(EXAMPLES, `${name}.tsx`), 'utf8')

    return (
        <Code
            className={className}
            code={source.replace(/^'use client'\n\n/, '')}
            component={children}
        />
    )
}
