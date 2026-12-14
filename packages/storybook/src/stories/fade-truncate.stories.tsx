import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import { FadeTruncate } from '@ui-kit.ai/components'

function Template(args: ComponentProps<typeof FadeTruncate>) {
    return (
        <div className='w-48'>
            <FadeTruncate {...args} />
        </div>
    )
}

const meta = {
    component: FadeTruncate,
    render: Template,
    title: 'FadeTruncate',
} satisfies Meta<typeof FadeTruncate>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    args: {
        children: 'reports/2026/quarterly/operations/regional-summary-final.pdf',
    },
    parameters: {
        displayName: 'Default',
    },
}

export const FitsItsContainer: Story = {
    args: {
        children: 'summary.pdf',
    },
    parameters: {
        displayName: 'Fits its container',
    },
}

function NameAndAccountTemplate(args: ComponentProps<typeof FadeTruncate>) {
    return (
        <div className='w-56'>
            <FadeTruncate {...args}>
                <span className='text-hi-contrast'>Northwind Supplies Ltd</span>{' '}
                <span className='tabular-nums'>GB33 BUKB 2020 1555 5555 55</span>
            </FadeTruncate>
        </div>
    )
}

export const NameAndAccount: Story = {
    parameters: {
        displayName: 'Name and account number',
    },
    render: NameAndAccountTemplate,
}
