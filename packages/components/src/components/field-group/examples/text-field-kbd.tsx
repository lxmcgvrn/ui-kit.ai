import { IconSearch } from '@tabler/icons-react'
import { FieldGroup, Input, Kbd, SearchField } from '@ui-kit.ai/components'

export default function FieldGroupTextFieldKbd() {
    return (
        <div
            className='m-auto w-full max-w-sm'
            data-example-layout
        >
            <SearchField aria-label='Search'>
                <FieldGroup>
                    <Input
                        icon={<IconSearch />}
                        placeholder='Search...'
                    />
                    <Kbd className='mr-1.5'>/</Kbd>
                </FieldGroup>
            </SearchField>
        </div>
    )
}
