import type { Meta, StoryObj } from '@storybook/react'

import { Button, type FilterGroupSchema, FilterMenu, type FilterValue } from '@ui-kit.ai/components'
import { CircleCheck, CircleDashed, CircleDot, CircleX } from 'lucide-react'
import { useState } from 'react'

const GROUPS: FilterGroupSchema[] = [
    {
        id: 'status',
        items: [
            { icon: <CircleDashed />, id: 'backlog', textValue: 'Backlog' },
            { icon: <CircleDot />, id: 'in-progress', textValue: 'In progress' },
            { icon: <CircleCheck />, id: 'done', textValue: 'Done' },
            { icon: <CircleX />, id: 'cancelled', textValue: 'Cancelled' },
        ],
        textValue: 'Status',
    },
    {
        id: 'priority',
        items: [
            { id: 'urgent', textValue: 'Urgent' },
            { id: 'high', textValue: 'High' },
            { id: 'low', textValue: 'Low' },
        ],
        textValue: 'Priority',
    },
    {
        id: 'due',
        items: [
            { id: 'today', textValue: 'Today' },
            { id: 'this-week', textValue: 'This week' },
            { id: 'this-month', textValue: 'This month' },
            {
                children: 'Pick a date…',
                id: 'custom',
                // Open a date picker here, then apply its value yourself.
                onAction: () => undefined,
                textValue: 'Custom date',
            },
        ],
        selectionMode: 'single',
        textValue: 'Due',
    },
]

function Template() {
    const [value, setValue] = useState<FilterValue[]>([{ id: 'status', values: ['in-progress'] }])

    return (
        <div className='flex flex-wrap items-center gap-2'>
            <FilterMenu
                items={GROUPS}
                onChange={setValue}
                value={value}
            />
            {value.length > 0 ? (
                <Button
                    onPress={() => setValue([])}
                    variant='tertiary'
                >
                    Clear
                </Button>
            ) : null}
        </div>
    )
}

const meta = {
    args: {
        items: GROUPS,
        onChange: () => undefined,
        value: [],
    },
    component: FilterMenu,
    render: () => <Template />,
    title: 'FilterMenu',
} satisfies Meta<typeof FilterMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    parameters: {
        displayName: 'Default',
    },
}
