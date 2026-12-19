'use client'

import { Form, FormSelect, Label, SelectButton } from '@ui-kit.ai/components'

export default function FormSelectIsBorderless() {
    return (
        <Form onSubmit={() => {}}>
            <FormSelect
                items={[
                    { id: 'apple', textValue: 'Apple' },
                    { id: 'banana', textValue: 'Banana' },
                ]}
                name='fruit'
            >
                <Label>Favorite fruit</Label>
                <SelectButton isBorderless />
            </FormSelect>
        </Form>
    )
}
