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
                name='food'
            >
                <Label>Favorite food</Label>
                <SelectButton />
                <Description>We use it to suggest recipes.</Description>
            </FormSelect>
        </Form>
    )
}
