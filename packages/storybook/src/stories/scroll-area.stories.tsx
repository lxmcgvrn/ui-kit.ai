import type { Meta, StoryObj } from '@storybook/react'

import { Card, ScrollArea } from '@ui-kit.ai/components'

const meta = {
    component: ScrollArea,
    title: 'ScrollArea',
} satisfies Meta<typeof ScrollArea>

export default meta
type Story = StoryObj<typeof meta>

const RELEASES = Array.from({ length: 30 }, (_, index) => ({
    id: index,
    name: `v1.${String(30 - index)}.0`,
    note: index % 3 === 0 ? 'Breaking changes to the theme tokens' : 'Fixes and small improvements',
}))

function Template(args: React.ComponentProps<typeof ScrollArea>) {
    return (
        <Card className='w-80'>
            <ScrollArea
                {...args}
                aria-label='Releases'
                className='h-64'
            >
                <ul className='px-4 py-2'>
                    {RELEASES.map((release) => (
                        <li
                            className='border-default border-b py-2 text-sm last:border-b-0'
                            key={release.id}
                        >
                            <span className='text-hi-contrast font-medium'>{release.name}</span>
                            <span className='block'>{release.note}</span>
                        </li>
                    ))}
                </ul>
            </ScrollArea>
        </Card>
    )
}

function TemplateHorizontal(args: React.ComponentProps<typeof ScrollArea>) {
    return (
        <Card className='w-80'>
            <ScrollArea
                {...args}
                aria-label='Releases'
                orientation='horizontal'
            >
                <ul className='flex gap-2 p-4'>
                    {RELEASES.map((release) => (
                        <li
                            className='border-default text-hi-contrast shrink-0 rounded border px-3 py-1 text-sm'
                            key={release.id}
                        >
                            {release.name}
                        </li>
                    ))}
                </ul>
            </ScrollArea>
        </Card>
    )
}

export const Default: Story = {
    parameters: {
        displayName: 'Default',
    },
    render: Template,
}

export const WithShims: Story = {
    args: {
        showShims: true,
    },
    parameters: {
        displayName: 'With shims',
    },
    render: Template,
}

export const Horizontal: Story = {
    args: {
        showShims: true,
    },
    parameters: {
        displayName: 'Horizontal',
    },
    render: TemplateHorizontal,
}
