'use client'

import { Input, SearchField, SearchFieldClearButton, SearchFieldGroup } from '@ui-kit.ai/components'
import { LucideSearch } from 'lucide-react'

export default function SearchFieldCollapsible() {
  return (
    <SearchField
      aria-label='Search orders'
      className='w-xs'
      isCollapsible
    >
      <SearchFieldGroup>
        <Input
          icon={<LucideSearch />}
          isBorderless
          placeholder='Search orders...'
        />
        <SearchFieldClearButton />
      </SearchFieldGroup>
    </SearchField>
  )
}
