'use client'

import {
    FieldGroup,
    Form,
    FormSubmitButton,
    FormTextField,
    Input,
    Label,
    TextFieldClearButton,
} from '@ui-kit.ai/components'
import { LucideAtSign } from 'lucide-react'

export default function FormSubmitButtonCustomLabel() {
    return (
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
                        icon={<LucideAtSign />}
                        isBorderless
                        placeholder='Enter your email address'
                    />
                    <TextFieldClearButton />
                </FieldGroup>
            </FormTextField>
            <FormSubmitButton className='ml-auto'>Save Changes</FormSubmitButton>
        </Form>
    )
}
