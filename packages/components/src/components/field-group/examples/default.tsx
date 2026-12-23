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
            className='w-full max-w-sm'
            data-example-layout
        >
            <TextField
                aria-label='Repository URL'
                defaultValue='https://github.com/lxmcgvrn/ui-kit.ai'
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
