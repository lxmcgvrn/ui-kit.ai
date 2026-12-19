'use client'

import {
    ComboBoxButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    Form,
    FormComboBox,
    Label,
} from '@ui-kit.ai/components'

export default function FormComboBoxDisabledKeys() {
    return (
        <Form onSubmit={() => {}}>
            <FormComboBox
                disabledKeys={['banana']}
                items={[
                    { id: 'apple', textValue: 'Apple' },
                    { id: 'banana', textValue: 'Banana' },
                    { id: 'cherry', textValue: 'Cherry' },
                ]}
                name='fruit'
            >
                <Label>Favorite fruit</Label>
                <ComboBoxFieldGroup>
                    <ComboBoxInput
                        isBorderless
                        placeholder='Type to search...'
                    />
                    <ComboBoxButton />
                </ComboBoxFieldGroup>
            </FormComboBox>
        </Form>
    )
}
