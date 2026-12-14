import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import {
    FieldGroup,
    Input,
    Label,
    NumberField,
    NumberFieldDecrementButton,
    NumberFieldIncrementButton,
} from '@ui-kit.ai/components'

function Template(props: ComponentProps<typeof NumberField>) {
    return (
        <NumberField {...props}>
            <Label>Amount</Label>
            <FieldGroup>
                <Input
                    isBorderless
                    placeholder='0'
                />
                <NumberFieldDecrementButton />
                <NumberFieldIncrementButton />
            </FieldGroup>
        </NumberField>
    )
}

const meta: Meta<typeof NumberField> = {
    args: {
        minValue: 0,
    },
    component: NumberField,
    render: Template,
    title: 'NumberField',
}

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
    parameters: {
        displayName: 'Default',
    },
}

export const Currency: Story = {
    args: {
        defaultValue: 1250,
        formatOptions: { currency: 'EUR', style: 'currency' },
        step: 10,
    },
    parameters: {
        displayName: 'Currency',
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

export const IsReadOnly: Story = {
    args: {
        isReadOnly: true,
    },
    parameters: {
        displayName: 'Read only',
    },
}
