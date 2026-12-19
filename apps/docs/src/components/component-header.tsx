import { IconArrowUpRight } from '@tabler/icons-react'
import { Heading, Link, Markdown } from '@ui-kit.ai/components'

import { hrefs } from '../lib/hrefs'
import { getComponentPage } from '../lib/pages'

/** A component page's title, description, and links to its code and docs. */
export function ComponentHeader({ name }: { name: string }) {
    const page = getComponentPage(name)
    const reactAriaUrl = page.see.find((url) => new URL(url).host === 'react-aria.adobe.com')
    const links = [
        { href: hrefs.githubComponentUrl(name), text: 'Source' },
        ...(reactAriaUrl == null ? [] : [{ href: reactAriaUrl, text: 'React Aria' }]),
        // The Markdown copy doesn't link to itself.
        { 'data-no-markdown': true, href: `${page.href}.md`, text: 'Markdown' },
    ]

    return (
        <header className='mb-8'>
            <Heading
                className='mb-0'
                level={1}
            >
                {page.title}
            </Heading>
            <Markdown className='mt-4'>{page.description}</Markdown>
            <nav aria-label='Links'>
                <ul className='mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm'>
                    {links.map(({ href, text, ...attributes }) => (
                        <li
                            key={href}
                            {...attributes}
                        >
                            <Link
                                className='flex items-center gap-1'
                                href={href}
                                target='_blank'
                            >
                                {text}
                                <IconArrowUpRight className='size-3' />
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    )
}
