'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormSubmitButton, FormTextField, Input, Label } from '@ui-kit.ai/components'
import { z } from 'zod'

const schema = z.object({
    email: z.email('Enter an email address'),
    name: z.string().min(1, 'Enter your name'),
})

export default function FormDefault() {
    return (
        <Form<z.infer<typeof schema>>
            onSubmit={(values) => {
                alert(JSON.stringify(values))
            }}
            options={{ resolver: zodResolver(schema) }}
        >
            <FormTextField
                className='mb-4'
                name='name'
            >
                <Label>Name</Label>
                <Input />
            </FormTextField>
            <FormTextField
                className='mb-4'
                name='email'
                type='email'
            >
                <Label>Email</Label>
                <Input />
            </FormTextField>
            <FormSubmitButton />
        </Form>
    )
}
