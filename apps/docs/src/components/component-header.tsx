import { Button, Heading, Link, Markdown } from '@ui-kit.ai/components'
import { ArrowUpRightIcon, CopyIcon } from 'lucide-react'

import { hrefs } from '../lib/hrefs'
import { getComponentPage } from '../lib/pages'

/** A component page's title, description, and links to its code and docs. */
export function ComponentHeader({ name }: { name: string }) {
    const page = getComponentPage(name)
    const reactAriaUrl = page.see.find((url) => new URL(url).host === 'react-aria.adobe.com')
    const links = [
        { href: hrefs.githubComponentUrl(name), text: 'Source' },
        ...(reactAriaUrl == null ? [] : [{ href: reactAriaUrl, text: 'React Aria' }]),
        { href: `${page.href}.md`, text: 'Markdown' },
    ]

    return (
        <header className='mb-8'>
            <div className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2'>
                <Heading
                    className='mb-0'
                    level={1}
                >
                    {page.title}
                </Heading>
                {/* Not wired up yet: it will copy the page's Markdown. */}
                <Button variant='secondary'>
                    <CopyIcon />
                    Copy page
                </Button>
            </div>
            <Markdown className='mt-4'>{page.description}</Markdown>
            <nav
                aria-label='Links'
                className='mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm'
            >
                {links.map(({ href, text }) => (
                    <Link
                        className='flex items-center gap-1'
                        href={href}
                        key={href}
                        target='_blank'
                    >
                        {text}
                        <ArrowUpRightIcon className='size-3' />
                    </Link>
                ))}
            </nav>
        </header>
    )
}
