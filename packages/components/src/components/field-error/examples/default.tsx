import { FieldError, Input, Label, TextField } from '@ui-kit.ai/components'

export default function FieldErrorDefault() {
    return (
        <TextField isInvalid>
            <Label>Full name</Label>
            <Input />
            <FieldError>Enter your full name</FieldError>
        </TextField>
    )
}
