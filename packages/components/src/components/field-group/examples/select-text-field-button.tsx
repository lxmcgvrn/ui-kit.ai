import {
    Button,
    FieldGroup,
    FieldGroupSegment,
    Input,
    Select,
    SelectButton,
    TextField,
} from '@ui-kit.ai/components'

export default function FieldGroupSelectTextFieldButton() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <FieldGroup>
                <FieldGroupSegment>
                    <Select
                        aria-label='Base branch'
                        defaultValue='main'
                        items={[
                            { id: 'main', textValue: 'main' },
                            { id: 'next', textValue: 'next' },
                        ]}
                    >
                        <SelectButton />
                    </Select>
                </FieldGroupSegment>
                <FieldGroupSegment className='flex-1'>
                    <TextField aria-label='Branch name'>
                        <Input placeholder='New branch name...' />
                    </TextField>
                </FieldGroupSegment>
                <FieldGroupSegment>
                    <Button variant='tertiary'>Create</Button>
                </FieldGroupSegment>
            </FieldGroup>
        </div>
    )
}
