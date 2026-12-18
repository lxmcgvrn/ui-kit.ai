import { Heading, ListBox } from '@ui-kit.ai/components'
import { ArrowUpRightIcon } from 'lucide-react'

import { hrefs } from '../lib/hrefs'
import { getComponentPages } from '../lib/pages'

/** Links to a component's code and docs, beside its page. */
export function ComponentLinks({ name }: { name: string }) {
    const page = getComponentPages().find(({ slug }) => slug === name)
    if (page == null) throw new Error(`There is no page for ${name}`)

    const links = [
        { href: hrefs.githubComponentUrl(name), text: 'Source' },
        ...(page.reactAriaUrl == null ? [] : [{ href: page.reactAriaUrl, text: 'React Aria' }]),
        { href: `${hrefs.component(name)}.md`, text: 'Markdown' },
    ]

    return (
        <section className='mb-4'>
            <Heading
                className='text-lo-contrast mb-2 ml-1 text-sm'
                level={3}
            >
                Links
            </Heading>
            <ListBox
                aria-label='Links'
                className='w-64'
                items={links.map(({ href, text }) => ({
                    children: (
                        <>
                            {text}
                            <ArrowUpRightIcon className='text-lo-contrast size-3' />
                        </>
                    ),
                    href,
                    id: href,
                    target: '_blank',
                    textValue: text,
                }))}
            />
        </section>
    )
}
