import type { ReactNode } from 'react'

import { ComponentLinks } from './component-links'
import { type DocsHeading, TableOfContents } from './table-of-contents'

/** A docs page, beside its headings and links. `rehype-article.mjs` adds it. */
export function Article({
    children,
    component,
    headings,
}: {
    children: ReactNode
    component?: string
    headings: string
}) {
    return (
        <>
            <main className='w-full max-w-3xl py-8 px-4 min-w-0 mx-auto'>{children}</main>
            <nav className='hidden md:block h-[calc(100dvh-3rem)] sticky top-12 px-4 py-6 min-w-0 overflow-y-auto scrollbar-thin'>
                <TableOfContents headings={JSON.parse(headings) as DocsHeading[]} />
                {component != null && <ComponentLinks name={component} />}
            </nav>
        </>
    )
}
