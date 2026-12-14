import type { Meta, StoryObj } from '@storybook/react'

import {
    CheckboxButton,
    CheckboxField,
    CheckboxGroup,
    Description,
    Label,
} from '@ui-kit.ai/components'
import { type ComponentProps } from 'react'

import * as DescriptionStories from './description.stories'
import * as LabelStories from './label.stories'

function Template(args: ComponentProps<typeof CheckboxGroup>) {
    return (
        <CheckboxGroup {...args}>
            <Label {...LabelStories.Default.args} />
            <CheckboxField value='item-a'>
                <CheckboxButton>Item A</CheckboxButton>
                <Description>Optional description</Description>
            </CheckboxField>
            <CheckboxField value='item-b'>
                <CheckboxButton>Item B</CheckboxButton>
                <Description>Optional description</Description>
            </CheckboxField>
            <Description {...DescriptionStories.Default.args} />
        </CheckboxGroup>
    )
}

const meta = {
    component: CheckboxGroup,
    render: Template,
    title: 'CheckboxGroup',
} satisfies Meta<typeof CheckboxGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    parameters: {
        displayName: 'Default',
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
export const IsDisabled: Story = {
    args: {
        isDisabled: true,
    },
    parameters: {
        displayName: 'Disabled',
    },
}
