import {
    FieldGroup,
    Input,
    TextField,
    TextFieldClearButton,
    TextFieldCopyButton,
} from '@ui-kit.ai/components'

export default function FieldGroupDefault() {
    return (
        <TextField
            aria-label='Repository URL'
            defaultValue='https://git.example.com/paperkite.git'
        >
            <FieldGroup>
                <Input />
                <TextFieldClearButton />
                <TextFieldCopyButton />
            </FieldGroup>
        </TextField>
    )
}
