import {
    Description,
    FieldGroup,
    Input,
    Label,
    TextField,
    TextFieldClearButton,
    TextFieldCopyButton,
    TextFieldVisibilityButton,
} from '@ui-kit.ai/components'

export default function TextFieldIsReadOnly() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <TextField
                defaultValue='you@example.com'
                isReadOnly
            >
                <Label>Email address</Label>
                <FieldGroup>
                    <Input />
                    <TextFieldClearButton />
                    <TextFieldVisibilityButton />
                    <TextFieldCopyButton />
                </FieldGroup>
                <Description>We only email you about new releases.</Description>
            </TextField>
        </div>
    )
}
