import {
    FieldGroup,
    Input,
    TextField,
    TextFieldClearButton,
    TextFieldCopyButton,
    TextFieldVisibilityButton,
} from '@ui-kit.ai/components'

export default function FieldGroupDefault() {
    return (
        <TextField aria-label='City'>
            <FieldGroup>
                <Input
                    isBorderless
                    placeholder='Enter your city...'
                />
                <TextFieldClearButton />
                <TextFieldVisibilityButton />
                <TextFieldCopyButton />
            </FieldGroup>
        </TextField>
    )
}
