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

export default function TextFieldDefault() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <TextField>
                <Label>Email address</Label>
                <FieldGroup>
                    <Input placeholder='you@example.com' />
                    <TextFieldClearButton />
                    <TextFieldVisibilityButton />
                    <TextFieldCopyButton />
                </FieldGroup>
                <Description>We only email you about new releases.</Description>
            </TextField>
        </div>
    )
}
