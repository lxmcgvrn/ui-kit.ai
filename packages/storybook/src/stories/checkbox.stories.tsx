import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import { CheckboxButton, CheckboxField, Description } from '@ui-kit.ai/components'

function Template(args: ComponentProps<typeof CheckboxField>) {
    return (
        <CheckboxField {...args}>
            <CheckboxButton>Email me about new features</CheckboxButton>
        </CheckboxField>
    )
}

function TemplateWithDescription(args: ComponentProps<typeof CheckboxField>) {
    return (
        <CheckboxField {...args}>
            <CheckboxButton>Email me about new features</CheckboxButton>
            <Description>At most one email a month.</Description>
        </CheckboxField>
    )
}

const meta = {
    component: CheckboxField,
    render: Template,
    title: 'Checkbox',
} satisfies Meta<typeof CheckboxField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    parameters: {
        displayName: 'Default',
    },
}
export const WithDescription: Story = {
    parameters: {
        displayName: 'With description',
    },
    render: TemplateWithDescription,
}
export const IsIndeterminate: Story = {
    args: {
        isIndeterminate: true,
    },
    parameters: {
        displayName: 'Indeterminate',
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
export const IsInvalid: Story = {
    args: {
        isInvalid: true,
    },
    parameters: {
        displayName: 'Invalid',
    },
}
