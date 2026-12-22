import { FieldError, Input, Label, TextField } from '@ui-kit.ai/components'

export default function FieldErrorLongMessage() {
    return (
        <TextField
            className='w-full max-w-sm'
            defaultValue='My Package'
            isInvalid
        >
            <Label>Package name</Label>
            <Input />
            <FieldError>
                Use only lowercase letters, numbers and hyphens, and start with a letter, such as
                my-package.
            </FieldError>
        </TextField>
    )
}
