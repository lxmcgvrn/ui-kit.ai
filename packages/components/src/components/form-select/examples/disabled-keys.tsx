'use client'

import { Description, Form, FormSelect, Label, SelectButton } from '@ui-kit.ai/components'
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen } from 'lucide-react'

export default function FormSelectDisabledKeys() {
    return (
        <Form onSubmit={() => {}}>
            <FormSelect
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
                name='select'
            >
                <Label>This is a label for a field</Label>
                <SelectButton />
                <Description>This is a description for a field</Description>
            </FormSelect>
        </Form>
    )
}
