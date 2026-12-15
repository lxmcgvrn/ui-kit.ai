'use client'

import { Description, Form, FormSelect, Label, SelectButton } from '@ui-kit.ai/components'
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from 'lucide-react'

export default function FormSelectDisabledKeys() {
    return (
        <Form onSubmit={() => {}}>
            <FormSelect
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
                name='select'
            >
                <Label>This is a label for a field</Label>
                <SelectButton />
                <Description>This is a description for a field</Description>
            </FormSelect>
        </Form>
    )
}
