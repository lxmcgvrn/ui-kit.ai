import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import { Form, FormNumberField, Input, Label } from '@ui-kit.ai/components'

function Template(args: ComponentProps<typeof FormNumberField>) {
    return (
        <Form onSubmit={() => {}}>
            <FormNumberField {...args}>
                <Label>Amount</Label>
                <Input placeholder='€0.00' />
            </FormNumberField>
        </Form>
    )
}

const meta = {
    args: {
        formatOptions: { currency: 'EUR', style: 'currency' },
        name: 'amount',
    },
    component: FormNumberField,
    render: Template,
    title: 'FormNumberField',
} satisfies Meta<typeof FormNumberField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    args: {},
    parameters: {
        displayName: 'Default',
    },
}
