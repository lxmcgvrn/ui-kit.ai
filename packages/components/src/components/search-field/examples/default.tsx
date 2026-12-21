import { IconSearch } from '@tabler/icons-react'
import { FieldGroup, Input, SearchField, SearchFieldClearButton } from '@ui-kit.ai/components'

export default function SearchFieldDefault() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <SearchField aria-label='Search'>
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
