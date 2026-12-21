'use client'

import { Button, FieldError, Form, Input, Label, TextField } from '@ui-kit.ai/components'

export default function FormDefault() {
    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={(event) => event.preventDefault()}
        >
            <TextField
                isRequired
                name='name'
                validate={(value) =>
                    /^[a-z][a-z0-9-]*$/.test(value)
                        ? null
                        : 'Use lowercase letters, numbers and hyphens'
                }
            >
                <Label>Package name</Label>
                <Input />
                <FieldError />
            </TextField>
            <Button
                type='submit'
                variant='primary'
            >
                Publish
            </Button>
        </Form>
    )
}
