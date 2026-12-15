import { Heading, ListBox } from '@ui-kit.ai/components'

export interface DocsHeading {
    id: string
    level: number
    text: string
}

export function TableOfContents({ headings }: { headings: DocsHeading[] }) {
    if (headings.length === 0) return null

    return (
        <section className='mb-4'>
            <Heading
                className='text-lo-contrast mb-2 ml-1 text-sm'
                level={3}
            >
                On this page
            </Heading>
            <ListBox
                aria-label='On this page'
                className='mb-4 w-64'
                items={headings.map(({ id, level, text }) => ({
                    className: level > 2 ? 'ml-2 truncate max-w-full' : 'truncate max-w-full',
                    href: `#${id}`,
                    id,
                    textValue: text,
                }))}
                selectionMode='single'
                showCheckmarkOnSelected={false}
            />
        </section>
    )
}
