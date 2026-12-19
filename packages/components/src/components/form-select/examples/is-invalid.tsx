'use client'

import { Form, FormSelect, Label, SelectButton } from '@ui-kit.ai/components'

export default function FormSelectIsInvalid() {
    return (
        <Form onSubmit={() => {}}>
            <FormSelect
                isInvalid
                items={[
                    { id: 'apple', textValue: 'Apple' },
                    { id: 'banana', textValue: 'Banana' },
                    { id: 'cherry', textValue: 'Cherry' },
                ]}
                name='fruit'
            >
                <Label>Favorite fruit</Label>
                <SelectButton />
            </FormSelect>
        </Form>
    )
}
