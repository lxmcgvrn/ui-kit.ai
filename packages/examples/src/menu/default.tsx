'use client'

import { Button, Menu, MenuItem, MenuTrigger, Popover } from '@ui-kit.ai/components'
import { getMockOptions, type MockOption } from '@ui-kit.ai/mocks'
import { LucideMenu } from 'lucide-react'

export default function MenuDefault() {
  return (
    <MenuTrigger>
      <Button
        aria-label='Open menu'
        className='px-2'
        isIcon
        variant='secondary'
      >
        <LucideMenu />
      </Button>
      <Popover>
        <Menu
          items={getMockOptions({
            withIcon: true,
            withSections: false,
          })}
        >
          {renderOption}
        </Menu>
      </Popover>
    </MenuTrigger>
  )
}

function renderOption(option: MockOption) {
  return <MenuItem icon={option.icon}>{option.textValue}</MenuItem>
}
