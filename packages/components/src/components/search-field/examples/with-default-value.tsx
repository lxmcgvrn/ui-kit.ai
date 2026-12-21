import { IconSearch } from '@tabler/icons-react'
import { FieldGroup, Input, SearchField, SearchFieldClearButton } from '@ui-kit.ai/components'

export default function SearchFieldWithDefaultValue() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <SearchField
                aria-label='Search'
                defaultValue='Initial search term'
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
