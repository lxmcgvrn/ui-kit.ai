import { IconSearch } from '@tabler/icons-react'
import { FieldGroup, Input, SearchField, SearchFieldClearButton } from '@ui-kit.ai/components'

export default function SearchFieldWithCustomWidth() {
    return (
        <SearchField
            aria-label='Search'
            className='w-[300px]'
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
    )
}
