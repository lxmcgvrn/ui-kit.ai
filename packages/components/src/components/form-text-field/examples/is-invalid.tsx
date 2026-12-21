'use client'

import { IconAt } from '@tabler/icons-react'
import {
    FieldGroup,
    Form,
    FormTextField,
    Input,
    Label,
    TextFieldClearButton,
} from '@ui-kit.ai/components'

export default function FormTextFieldIsInvalid() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Form onSubmit={() => {}}>
                <FormTextField
                    isInvalid
                    name='email'
                >
                    <Label>This is a label for a field</Label>
                    <FieldGroup>
                        <Input
                            icon={<IconAt />}
                            isBorderless
                            placeholder='Enter your email address'
                        />
                        <TextFieldClearButton />
                    </FieldGroup>
                </FormTextField>
            </Form>
        </div>
    )
}
