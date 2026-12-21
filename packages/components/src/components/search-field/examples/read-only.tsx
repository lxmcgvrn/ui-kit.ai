import { IconSearch } from '@tabler/icons-react'
import { FieldGroup, Input, SearchField, SearchFieldClearButton } from '@ui-kit.ai/components'

export default function SearchFieldReadOnly() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <SearchField
                aria-label='Search'
                defaultValue='Read only search field'
                isReadOnly
            >
                <FieldGroup>
                    <Input
                        icon={<IconSearch />}
                        isBorderless
                        placeholder='Search...'
                    />
                    <SearchFieldClearButton />
                </FieldGroup>
            </SearchField>
        </div>
    )
}
