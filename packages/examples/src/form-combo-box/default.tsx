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

export default function FormComboBoxDefault() {
    return (
        <Form onSubmit={() => {}}>
            <FormComboBox
                items={[
                    { icon: <AppleIcon />, id: 'apple', textValue: 'Apple' },
                    { icon: <BananaIcon />, id: 'banana', textValue: 'Banana' },
                    { icon: <CarrotIcon />, id: 'carrot', textValue: 'Carrot' },
                    { icon: <LeafyGreenIcon />, id: 'spinach', textValue: 'Spinach' },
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
