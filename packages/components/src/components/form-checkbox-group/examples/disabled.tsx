'use client'

import {
    CheckboxButton,
    CheckboxField,
    Description,
    Form,
    FormCheckboxGroup,
    Label,
} from '@ui-kit.ai/components'

export default function FormCheckboxGroupDisabled() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Form onSubmit={() => {}}>
                <FormCheckboxGroup
                    isDisabled
                    name='preferences'
                >
                    <Label>This is a label for a field</Label>
                    <CheckboxField value='item-a'>
                        <CheckboxButton>Item A</CheckboxButton>
                        <Description>Optional description</Description>
                    </CheckboxField>
                    <CheckboxField value='item-b'>
                        <CheckboxButton>Item B</CheckboxButton>
                        <Description>Optional description</Description>
                    </CheckboxField>
                    <Description>This is a description for a field</Description>
                </FormCheckboxGroup>
            </Form>
        </div>
    )
}
