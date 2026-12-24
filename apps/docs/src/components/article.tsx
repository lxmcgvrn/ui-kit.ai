import type { ReactNode } from 'react'

import { tv } from 'tailwind-variants'

import { type DocsHeading, TableOfContents } from './table-of-contents'

/** A docs page, beside its headings. `rehype-article.mjs` adds it. */
export function Article({ children, headings }: { children: ReactNode; headings: string }) {
    return (
        <>
            <main className='mx-auto w-full max-w-3xl min-w-0 px-4 py-8'>{children}</main>
            <nav className={navStyles()}>
                <TableOfContents headings={JSON.parse(headings) as DocsHeading[]} />
            </nav>
        </>
    )
}

const navStyles = tv({
    base: [
        'hidden md:block',
        'sticky top-12 h-[calc(100dvh-3rem)] min-w-0',
        'scrollbar-thin overflow-y-auto',
        'px-3 py-6',
    ],
})
