import {
    FieldGroup,
    Input,
    TextField,
    TextFieldClearButton,
    TextFieldCopyButton,
} from '@ui-kit.ai/components'

export default function FieldGroupDefault() {
    return (
        <div
            className='m-auto w-full max-w-sm'
            data-example-layout
        >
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
        </div>
    )
}
