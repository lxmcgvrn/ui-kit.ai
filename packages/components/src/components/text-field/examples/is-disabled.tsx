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

export default function TextFieldIsDisabled() {
    return (
        <TextField isDisabled>
            <Label>API key</Label>
            <FieldGroup>
                <Input
                    isBorderless
                    placeholder='Paste your key'
                />
                <TextFieldClearButton />
                <TextFieldVisibilityButton />
                <TextFieldCopyButton />
            </FieldGroup>
            <Description>You can find it in your account settings.</Description>
        </TextField>
    )
}
