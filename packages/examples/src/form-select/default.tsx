'use client'

import { Description, Form, FormSelect, Label, SelectButton } from '@ui-kit.ai/components'
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from 'lucide-react'

export default function FormSelectDefault() {
    return (
        <Form onSubmit={() => {}}>
            <FormSelect
                items={[
                    { icon: <AppleIcon />, id: 'apple', textValue: 'Apple' },
                    { icon: <BananaIcon />, id: 'banana', textValue: 'Banana' },
                    { icon: <CarrotIcon />, id: 'carrot', textValue: 'Carrot' },
                    { icon: <LeafyGreenIcon />, id: 'spinach', textValue: 'Spinach' },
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
