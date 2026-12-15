'use client'

import { FieldGroup, Input, SearchField, SearchFieldClearButton } from '@ui-kit.ai/components'
import { SearchIcon } from 'lucide-react'

export default function SearchFieldWithCustomWidth() {
    return (
        <SearchField
            aria-label='Search'
            className='w-[300px]'
        >
            <FieldGroup>
                <Input
                    icon={<SearchIcon />}
                    isBorderless
                    placeholder='Search...'
                />
                <SearchFieldClearButton />
            </FieldGroup>
        </SearchField>
    )
}
