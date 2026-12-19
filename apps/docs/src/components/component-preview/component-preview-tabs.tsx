'use client'

import type { ReactNode } from 'react'

import { IconArrowUpRight } from '@tabler/icons-react'
import {
    Card,
    CardBody,
    CopyButton,
    LinkButton,
    Tab,
    TabList,
    TabPanel,
    Tabs,
    Tooltip,
    TooltipTrigger,
} from '@ui-kit.ai/components'
import { twMerge } from 'tailwind-variants'

export function ComponentPreviewTabs({
    className,
    code,
    component,
    href,
    source,
}: {
    className?: string
    /** The example as shown: its imports and JSX. */
    code: ReactNode
    component: ReactNode
    /** The example's file on GitHub. */
    href: string
    /** The example's whole file, which is what Copy copies. */
    source: string
}) {
    return (
        <Card className={className}>
            <Tabs>
                <div
                    className='flex'
                    data-no-markdown
                >
                    <TabList className='flex-1'>
                        <Tab id='preview'>Preview</Tab>
                        <Tab id='code'>Code</Tab>
                    </TabList>
                    <div className='border-default flex items-center gap-0.5 border-b px-1.5'>
                        <TooltipTrigger>
                            <LinkButton
                                aria-label='View source'
                                href={href}
                                isIcon
                                target='_blank'
                                variant='tertiary'
                            >
                                <IconArrowUpRight />
                            </LinkButton>
                            <Tooltip placement='top'>View source</Tooltip>
                        </TooltipTrigger>
                        <CopyButton value={source} />
                    </div>
                </div>
                <CardBody>
                    {/* Both stay mounted: demos keep their state, and the HTML has the code. */}
                    <TabPanel
                        className={twMerge(
                            // Code fills the width. Anything else is centered at its own size.
                            'p-8',
                            'flex items-center justify-center has-[pre]:block',
                            'bg-[radial-gradient(var(--theme-default-bg-tint)_1px,transparent_1px)] [background-size:16px_16px]',
                            'data-inert:hidden'
                        )}
                        data-no-markdown
                        id='preview'
                        shouldForceMount
                    >
                        {component}
                    </TabPanel>
                    <TabPanel
                        className='data-inert:hidden'
                        id='code'
                        shouldForceMount
                    >
                        {code}
                    </TabPanel>
                </CardBody>
            </Tabs>
        </Card>
    )
}
