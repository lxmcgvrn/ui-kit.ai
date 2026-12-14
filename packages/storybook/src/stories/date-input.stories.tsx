import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import { DateInput, Description, FieldGroup, Label } from '@ui-kit.ai/components'
import { DateField } from 'react-aria-components'

import * as DescriptionStories from './description.stories'

function BorderlessTemplate(props: ComponentProps<typeof DateInput>) {
    return (
        <DateField>
            <Label>Date of birth</Label>
            <FieldGroup>
                <DateInput
                    {...props}
                    isBorderless
                />
            </FieldGroup>
        </DateField>
    )
}

function Template(props: ComponentProps<typeof DateInput>) {
    return (
        <DateField>
            <Label>Date of birth</Label>
            <DateInput {...props} />
            <Description {...DescriptionStories.Default.args} />
        </DateField>
    )
}

const meta = {
    component: DateInput,
    render: Template,
    title: 'DateInput',
} satisfies Meta<typeof DateInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    parameters: {
        displayName: 'Default',
    },
}

/**
 * Set `isBorderless` when the DateInput sits inside a FieldGroup, so the group
 * draws the border and focus ring.
 */
export const IsBorderless: Story = {
    parameters: {
        displayName: 'Borderless',
    },
    render: BorderlessTemplate,
}
