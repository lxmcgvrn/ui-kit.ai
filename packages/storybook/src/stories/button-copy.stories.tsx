import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import { ButtonCopy, FadeTruncate } from '@ui-kit.ai/components'

const IBAN = 'GB33 BUKB 2020 1555 5555 55'

const meta = {
    args: {
        'aria-label': 'Copy IBAN',
        getValue: () => IBAN,
    },
    component: ButtonCopy,
    title: 'ButtonCopy',
} satisfies Meta<typeof ButtonCopy>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    args: {
        variant: 'secondary',
    },
    parameters: {
        displayName: 'Default',
    },
}

function InRowTemplate(args: ComponentProps<typeof ButtonCopy>) {
    return (
        <div className='group/row hover:bg-tint flex w-72 items-center gap-2 rounded px-2 py-1'>
            <FadeTruncate className='text-hi-contrast tabular-nums'>{IBAN}</FadeTruncate>
            <ButtonCopy
                {...args}
                className='!size-6 opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100'
                variant='tertiary'
            />
        </div>
    )
}

/**
 * Shows on hover or keyboard focus, so a list of values stays quiet.
 */
export const InRow: Story = {
    parameters: {
        displayName: 'In a row',
    },
    render: InRowTemplate,
}
