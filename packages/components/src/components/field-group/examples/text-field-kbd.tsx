'use client'

import { FieldGroup, Input, Kbd, SearchField } from '@ui-kit.ai/components'
import { SearchIcon } from 'lucide-react'

export default function FieldGroupTextFieldKbd() {
    return (
        <FieldGroup>
            <SearchField aria-label='Search'>
                <Input
                    icon={<SearchIcon />}
                    isBorderless
                    placeholder='Search...'
                />
            </SearchField>
            <Kbd className='mr-1.5'>/</Kbd>
        </FieldGroup>
    )
}
