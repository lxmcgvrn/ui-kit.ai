'use client'

import { Autocomplete, FieldGroup, Input, Menu, MenuItem, SearchField } from '@ui-kit.ai/components'
import { LucideCopy, LucideHistory, LucidePencil, LucideSearch, LucideTrash2 } from 'lucide-react'

/** A menu without its popover, as a tile is the same color as one. */
export function MenuDemo() {
  return (
    <div className='w-full'>
      <Autocomplete>
        <SearchField aria-label='Search actions'>
          <FieldGroup>
            <Input
              icon={<LucideSearch />}
              isBorderless
              placeholder='Search actions...'
            />
          </FieldGroup>
        </SearchField>
        <Menu
          aria-label='Document actions'
          className='mt-1'
        >
          <MenuItem icon={<LucidePencil />}>Rename</MenuItem>
          <MenuItem icon={<LucideCopy />}>Make a copy</MenuItem>
          <MenuItem
            description='Restore an earlier draft'
            icon={<LucideHistory />}
          >
            Version history
          </MenuItem>
          <MenuItem
            icon={<LucideTrash2 />}
            intent='error'
          >
            Move to trash
          </MenuItem>
        </Menu>
      </Autocomplete>
    </div>
  )
}
