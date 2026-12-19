'use client'

import {
    Form,
    FormResetOnSubmit,
    FormSubmitButton,
    FormTextField,
    Input,
    Label,
} from '@ui-kit.ai/components'

export default function FormResetOnSubmitDefault() {
    return (
        <Form onSubmit={() => {}}>
            <FormResetOnSubmit />
            <FormTextField
                className='mb-4'
                name='name'
            >
                <Label>Name</Label>
                <Input />
            </FormTextField>
            <FormSubmitButton />
        </Form>
    )
}
