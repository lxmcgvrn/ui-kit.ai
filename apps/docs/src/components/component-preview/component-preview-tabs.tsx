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

/**
 * The Preview tab's panel, which shows an example at its own size, centered. Its `className` sets how the example
 * sits in it, such as how wide it is.
 */
export function ComponentPreviewCanvas({
    children,
    className,
}: {
    /** The example. */
    children: ReactNode
    /** The classes that set how the example sits in the panel. */
    className?: string
}) {
    return (
        // It stays mounted, so that a demo keeps its state.
        <TabPanel
            className={twMerge(
                // Code fills the width. Anything else is centered at its own size.
                'p-8',
                'flex items-center justify-center has-[pre]:block',
                'bg-[radial-gradient(var(--theme-default-bg-tint)_1px,transparent_1px)] bg-size-[16px_16px]',
                'data-inert:hidden',
                className
            )}
            data-no-markdown
            id='preview'
            shouldForceMount
        >
            {children}
        </TabPanel>
    )
}

/** An example's card: its {@linkcode ComponentPreviewCanvas}, and its code in the Code tab. */
export function ComponentPreviewTabs({
    children,
    code,
    href,
    source,
}: {
    /** The {@linkcode ComponentPreviewCanvas} the example is shown in. */
    children: ReactNode
    /** The example as shown: its imports and JSX. */
    code: ReactNode
    /** The example's file on GitHub. */
    href: string
    /** The example's whole file, which is what Copy copies. */
    source: string
}) {
    return (
        <Card className='mb-8'>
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
                    {children}
                    {/* It stays mounted, so that the HTML has the code. */}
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
