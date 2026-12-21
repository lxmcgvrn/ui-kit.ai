import { Button, FieldGroup, Input, Select, SelectButton, TextField } from '@ui-kit.ai/components'

export default function FieldGroupSelectTextFieldButton() {
    return (
        <div
            className='m-auto w-full max-w-sm'
            data-example-layout
        >
            <FieldGroup>
                <Select
                    aria-label='Base branch'
                    className='w-auto shrink-0'
                    defaultValue='main'
                    items={[
                        { id: 'main', textValue: 'main' },
                        { id: 'next', textValue: 'next' },
                    ]}
                >
                    <SelectButton />
                </Select>
                <TextField aria-label='Branch name'>
                    <Input placeholder='New branch name...' />
                </TextField>
                <Button variant='tertiary'>Create</Button>
            </FieldGroup>
        </div>
    )
}
