import type { ReactNode } from 'react'

import { CopyMarkdownButton } from './copy-markdown-button'
import { type DocsHeading, TableOfContents } from './table-of-contents'

/** A docs page, beside its headings. `rehype-article.mjs` adds it. */
export function Article({ children, headings }: { children: ReactNode; headings: string }) {
    return (
        <>
            <main className='w-full max-w-3xl py-8 px-4 min-w-0 mx-auto'>
                <CopyMarkdownButton className='float-right mb-2 ml-4' />
                {children}
            </main>
            <nav className='hidden md:block h-[calc(100dvh-3rem)] sticky top-12 px-4 py-6 min-w-0 overflow-y-auto scrollbar-thin'>
                <TableOfContents headings={JSON.parse(headings) as DocsHeading[]} />
            </nav>
        </>
    )
}
