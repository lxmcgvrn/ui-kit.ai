import { FieldError, Form, Input, Label, TextField } from '@ui-kit.ai/components'

export default function FormServerErrors() {
    return (
        <Form
            className='w-full max-w-sm'
            validationErrors={{ name: 'paperkite is already taken' }}
        >
            <TextField
                defaultValue='paperkite'
                name='name'
            >
                <Label>Package name</Label>
                <Input />
                <FieldError />
            </TextField>
        </Form>
    )
}
