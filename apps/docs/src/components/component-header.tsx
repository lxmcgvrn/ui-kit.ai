import { Button, Heading, Markdown } from '@ui-kit.ai/components'
import { CopyIcon } from 'lucide-react'

import { getComponentPages } from '../lib/pages'

/** A component page's title and description. */
export function ComponentHeader({ name }: { name: string }) {
    const page = getComponentPages().find(({ slug }) => slug === name)
    if (page == null) throw new Error(`There is no page for ${name}`)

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
        </header>
    )
}
