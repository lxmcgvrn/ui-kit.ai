'use client'

import { IconAt } from '@tabler/icons-react'
import {
    FieldGroup,
    Form,
    FormSubmitButton,
    FormTextField,
    Input,
    Label,
    TextFieldClearButton,
} from '@ui-kit.ai/components'

export default function FormSubmitButtonCustomLabel() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Form
                className='flex flex-col'
                onSubmit={async () => {
                    await new Promise((resolve) => setTimeout(resolve, 1000))
                }}
            >
                <FormTextField
                    className='mb-4'
                    name='email_address'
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
                <FormSubmitButton className='ml-auto'>Save Changes</FormSubmitButton>
            </Form>
        </div>
    )
}
