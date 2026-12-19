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
                name='food'
            >
                <Label>Favorite food</Label>
                <ComboBoxFieldGroup>
                    <ComboBoxInput
                        icon={<LucideSearch />}
                        isBorderless
                        placeholder='Type to search...'
                    />
                    <ComboBoxClearButton />
                    <ComboBoxButton />
                </ComboBoxFieldGroup>
                <Description>We use it to suggest recipes.</Description>
            </FormComboBox>
        </Form>
    )
}
