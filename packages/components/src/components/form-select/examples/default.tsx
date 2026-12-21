'use client'

import { IconApple, IconBanana, IconCarrot, IconLeaf } from '@tabler/icons-react'
import { Description, Form, FormSelect, Label, SelectButton } from '@ui-kit.ai/components'

export default function FormSelectDefault() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Form onSubmit={() => {}}>
                <FormSelect
                    items={[
                        { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                        { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                        { icon: <IconCarrot />, id: 'carrot', textValue: 'Carrot' },
                        { icon: <IconLeaf />, id: 'spinach', textValue: 'Spinach' },
                    ]}
                    name='select'
                >
                    <Label>This is a label for a field</Label>
                    <SelectButton />
                    <Description>This is a description for a field</Description>
                </FormSelect>
            </Form>
        </div>
    )
}
