'use client'

import { Form, FormSelect, Label, SelectButton } from '@ui-kit.ai/components'

export default function FormSelectDisabledKeys() {
    return (
        <Form onSubmit={() => {}}>
            <FormSelect
                disabledKeys={['banana']}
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
