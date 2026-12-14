import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps, ComponentType } from 'react'

import {
    DateRangePicker,
    DateRangePickerInput,
    Description,
    FieldError,
    Label,
} from '@ui-kit.ai/components'

import * as DescriptionStories from './description.stories'

function Template(props: ComponentProps<typeof DateRangePicker>) {
    return (
        <DateRangePicker {...props}>
            <Label>Trip dates</Label>
            <DateRangePickerInput />
            <Description {...DescriptionStories.Default.args} />
            <FieldError>Choose both a start and an end date.</FieldError>
        </DateRangePicker>
    )
}

function WithoutLabelTemplate(props: ComponentProps<typeof DateRangePicker>) {
    return <DateRangePicker {...props} />
}

const meta = {
    component: DateRangePicker,
    render: Template,
    subcomponents: {
        DateRangePickerInput: DateRangePickerInput as ComponentType<unknown>,
    },
    title: 'DateRangePicker',
} satisfies Meta<typeof DateRangePicker>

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

/**
 * Without children, DateRangePicker renders a DateRangePickerInput on its own.
 * Give it an `aria-label` in place of a Label.
 */
export const WithoutLabel: Story = {
    args: {
        'aria-label': 'Trip dates',
    },
    parameters: {
        displayName: 'Without label',
    },
    render: WithoutLabelTemplate,
}
