'use client'

import {
    ComboBox,
    ComboBoxButton,
    ComboBoxClearButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    Description,
    Label,
} from '@ui-kit.ai/components'
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon, SearchIcon } from 'lucide-react'

export default function ComboBoxDefault() {
    return (
        <ComboBox
            items={[
                { icon: <AppleIcon />, id: 'apple', textValue: 'Apple' },
                { icon: <BananaIcon />, id: 'banana', textValue: 'Banana' },
                { icon: <CarrotIcon />, id: 'carrot', textValue: 'Carrot' },
                { icon: <LeafyGreenIcon />, id: 'spinach', textValue: 'Spinach' },
            ]}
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
        </ComboBox>
    )
}
