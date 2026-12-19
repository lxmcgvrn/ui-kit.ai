'use client'

import { Form, FormSelect, Label, SelectButton } from '@ui-kit.ai/components'

export default function FormSelectIsDisabled() {
    return (
        <Form onSubmit={() => {}}>
            <FormSelect
                isDisabled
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
