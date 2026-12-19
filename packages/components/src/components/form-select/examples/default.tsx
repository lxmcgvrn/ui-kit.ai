'use client'

import { Description, Form, FormSelect, Label, SelectButton } from '@ui-kit.ai/components'
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen } from 'lucide-react'

export default function FormSelectDefault() {
    return (
        <Form onSubmit={() => {}}>
            <FormSelect
                items={[
                    { icon: <LucideApple />, id: 'apple', textValue: 'Apple' },
                    { icon: <LucideBanana />, id: 'banana', textValue: 'Banana' },
                    { icon: <LucideCarrot />, id: 'carrot', textValue: 'Carrot' },
                    { icon: <LucideLeafyGreen />, id: 'spinach', textValue: 'Spinach' },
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
