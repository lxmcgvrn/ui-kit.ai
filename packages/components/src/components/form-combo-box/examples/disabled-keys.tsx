'use client'

import {
    ComboBoxButton,
    ComboBoxClearButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    Description,
    Form,
    FormComboBox,
    Label,
} from '@ui-kit.ai/components'
import {
    LucideApple,
    LucideBanana,
    LucideCarrot,
    LucideLeafyGreen,
    LucideSearch,
} from 'lucide-react'

export default function FormComboBoxDisabledKeys() {
    return (
        <Form onSubmit={() => {}}>
            <FormComboBox
                disabledKeys={['carrot', 'spinach']}
                items={[
                    {
                        id: 'fruits',
                        items: [
                            { icon: <LucideBanana />, id: 'banana', textValue: 'Banana' },
                            { icon: <LucideApple />, id: 'apple', textValue: 'Apple' },
                        ],
                        textValue: 'Fruits',
                    },
                    {
                        id: 'vegetables',
                        items: [
                            { icon: <LucideCarrot />, id: 'carrot', textValue: 'Carrot' },
                            { icon: <LucideLeafyGreen />, id: 'spinach', textValue: 'Spinach' },
                        ],
                        textValue: 'Vegetables',
                    },
                ]}
                name='combobox'
            >
                <Label>This is a label for a field</Label>
                <ComboBoxFieldGroup>
                    <ComboBoxInput
                        icon={<LucideSearch />}
                        isBorderless
                        placeholder='Type to search...'
                    />
                    <ComboBoxClearButton />
                    <ComboBoxButton />
                </ComboBoxFieldGroup>
                <Description>This is a description for a field</Description>
            </FormComboBox>
        </Form>
    )
}
