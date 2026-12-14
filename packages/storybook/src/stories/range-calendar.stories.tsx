import type { Meta, StoryObj } from '@storybook/react'

import { RangeCalendar } from '@ui-kit.ai/components'

const meta = {
    args: {
        'aria-label': 'Trip dates',
    },
    component: RangeCalendar,
    title: 'RangeCalendar',
} satisfies Meta<typeof RangeCalendar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    parameters: {
        displayName: 'Default',
    },
}

export const IsDisabled: Story = {
    args: {
        isDisabled: true,
    },
    parameters: {
        displayName: 'Disabled',
    },
}
