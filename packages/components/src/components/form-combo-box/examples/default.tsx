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

export default function FormComboBoxDefault() {
    return (
        <Form onSubmit={() => {}}>
            <FormComboBox
                items={[
                    { icon: <LucideApple />, id: 'apple', textValue: 'Apple' },
                    { icon: <LucideBanana />, id: 'banana', textValue: 'Banana' },
                    { icon: <LucideCarrot />, id: 'carrot', textValue: 'Carrot' },
                    { icon: <LucideLeafyGreen />, id: 'spinach', textValue: 'Spinach' },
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
