'use client'

import { Heading, Link } from '@ui-kit.ai/components'
import { usePathname } from 'next/navigation'

import { hrefs } from '../lib/hrefs'
import { usePages } from './providers/pages-provider'
import { Sidebar } from './sidebar'

const GETTING_STARTED = [
    { href: hrefs.docs.getting_started.introduction, title: 'Introduction' },
    { href: hrefs.docs.getting_started.installation, title: 'Installation' },
    { href: hrefs.docs.getting_started.theme, title: 'Theme' },
]

/** Links to every page of the docs. */
export function SideNav() {
    return (
        <Sidebar
            aria-label='Docs'
            className='hidden md:block'
        >
            <SideNavSection
                links={GETTING_STARTED}
                title='Getting started'
            />
            <SideNavSection
                links={usePages()}
                title='Components'
            />
        </Sidebar>
    )
}

function SideNavSection({
    links,
    title,
}: {
    links: { href: string; title: string }[]
    title: string
}) {
    const pathname = usePathname()

    return (
        <section className='mb-4'>
            <Heading
                className='text-lo-contrast mb-2 ml-0.75 text-sm'
                level={3}
            >
                {title}
            </Heading>
            <ul>
                {links.map((link) => (
                    <li
                        className='mb-px'
                        key={link.href}
                    >
                        <Link
                            aria-current={link.href === pathname ? 'page' : undefined}
                            className='text-hi-contrast hover:bg-tint aria-[current]:bg-tint block rounded-sm px-2 py-0.5
                                text-sm no-underline'
                            href={link.href}
                        >
                            {link.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    )
}
