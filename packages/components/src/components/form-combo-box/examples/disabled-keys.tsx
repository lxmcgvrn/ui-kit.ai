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
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon, SearchIcon } from 'lucide-react'

export default function FormComboBoxDisabledKeys() {
    return (
        <Form onSubmit={() => {}}>
            <FormComboBox
                disabledKeys={['carrot', 'spinach']}
                items={[
                    {
                        id: 'fruits',
                        items: [
                            { icon: <BananaIcon />, id: 'banana', textValue: 'Banana' },
                            { icon: <AppleIcon />, id: 'apple', textValue: 'Apple' },
                        ],
                        textValue: 'Fruits',
                    },
                    {
                        id: 'vegetables',
                        items: [
                            { icon: <CarrotIcon />, id: 'carrot', textValue: 'Carrot' },
                            { icon: <LeafyGreenIcon />, id: 'spinach', textValue: 'Spinach' },
                        ],
                        textValue: 'Vegetables',
                    },
                ]}
                name='combobox'
            >
                <Label>This is a label for a field</Label>
                <ComboBoxFieldGroup>
                    <ComboBoxInput
                        icon={<SearchIcon />}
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
