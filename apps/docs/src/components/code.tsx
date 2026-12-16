'use client'

import type { Dispatch, ReactNode, SetStateAction } from 'react'

import { Card, CardBody, Tab, TabList, TabPanel, Tabs } from '@ui-kit.ai/components'
import { createContext } from 'react'
import { twMerge } from 'tailwind-merge'

export const ShowCodeContext = createContext<[boolean, Dispatch<SetStateAction<boolean>>] | null>(
    null
)

export function Code({
    className,
    code,
    component,
}: {
    className?: string
    code: ReactNode
    component: ReactNode
}) {
    return (
        <Card className={className}>
            <Tabs>
                <TabList>
                    <Tab id='preview'>Preview</Tab>
                    <Tab id='code'>Code</Tab>
                </TabList>
                <CardBody>
                    <TabPanel
                        className={twMerge(
                            // Code fills the width. Anything else is centered at its own size.
                            'p-8',
                            'flex items-center justify-center has-[pre]:block',
                            'bg-[radial-gradient(var(--theme-default-bg-tint)_1px,transparent_1px)] [background-size:16px_16px]'
                        )}
                        id='preview'
                    >
                        {component}
                    </TabPanel>
                    <TabPanel id='code'>{code}</TabPanel>
                </CardBody>
            </Tabs>
        </Card>
    )
}
