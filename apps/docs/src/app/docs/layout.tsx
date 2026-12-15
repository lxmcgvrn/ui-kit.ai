'use client'

import { Heading, ListBox, type OptionsSchema } from '@ui-kit.ai/components'
import { useSelectedLayoutSegments } from 'next/navigation'

import { usePages } from '../../components/providers/pages-provider'
import { Sidebar } from '../../components/sidebar'
import { hrefs } from '../../lib/hrefs'

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    const items: OptionsSchema<'listbox'>[] = usePages().map((page) => ({
        className: 'mb-px',
        href: page.href,
        id: page.slug,
        textValue: page.title,
    }))
    const selectedLayoutSegments = useSelectedLayoutSegments()
    const selectedLayoutSegment = selectedLayoutSegments[selectedLayoutSegments.length - 1]

    return (
        <div className='grid grid-cols-1 md:grid-cols-[1fr_4fr_1fr] gap-8 '>
            <Sidebar className='hidden md:block'>
                <section className='mb-4'>
                    <Heading
                        className='ml-0.75  text-sm text-lo-contrast mb-2'
                        level={3}
                    >
                        Getting started
                    </Heading>
                    <ListBox
                        className='w-64 mb-4'
                        items={[
                            {
                                href: hrefs.docs.getting_started.introduction,
                                id: 'introduction',
                                textValue: 'Introduction',
                            },
                            {
                                href: hrefs.docs.getting_started.installation,
                                id: 'installation',
                                textValue: 'Installation',
                            },
                            {
                                href: hrefs.docs.getting_started.theme,
                                id: 'theme',
                                textValue: 'Theme',
                            },
                            {
                                href: hrefs.docs.getting_started.mcp_server,
                                id: 'mcp-server',
                                textValue: 'MCP server',
                            },
                        ]}
                        selectedKeys={selectedLayoutSegment != null ? [selectedLayoutSegment] : []}
                        selectionMode='single'
                        showCheckmarkOnSelected={false}
                    />
                </section>
                <section className='mb-4'>
                    <Heading
                        className='ml-0.75  text-sm mb-2 text-lo-contrast'
                        level={3}
                    >
                        Components
                    </Heading>
                    <ListBox
                        className='w-64 mb-4'
                        items={items}
                        selectedKeys={selectedLayoutSegment != null ? [selectedLayoutSegment] : []}
                        selectionMode='single'
                        showCheckmarkOnSelected={false}
                    />
                </section>
            </Sidebar>
            {children}
        </div>
    )
}
