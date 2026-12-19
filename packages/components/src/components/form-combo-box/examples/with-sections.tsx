'use client'

import {
    ComboBoxButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    Form,
    FormComboBox,
    Label,
} from '@ui-kit.ai/components'

export default function FormComboBoxWithSections() {
    return (
        <Form onSubmit={() => {}}>
            <FormComboBox
                items={[
                    {
                        id: 'fruits',
                        items: [
                            { id: 'apple', textValue: 'Apple' },
                            { id: 'banana', textValue: 'Banana' },
                        ],
                        textValue: 'Fruits',
                    },
                    {
                        id: 'vegetables',
                        items: [
                            { id: 'carrot', textValue: 'Carrot' },
                            { id: 'spinach', textValue: 'Spinach' },
                        ],
                        textValue: 'Vegetables',
                    },
                ]}
                name='food'
            >
                <Label>Favorite food</Label>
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
