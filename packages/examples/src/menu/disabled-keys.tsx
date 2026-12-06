'use client'

import { Button, Collection, Menu, MenuItem, MenuSection, MenuSectionHeader, MenuTrigger, Popover } from '@ui-kit.ai/components'
import { getMockOptions, type MockOption, type MockOptionsSection } from '@ui-kit.ai/mocks'
import { LucideMenu } from 'lucide-react'

export default function MenuDisabledKeys() {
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
          disabledKeys={['carrot', 'spinach']}
          items={getMockOptions({
            withIcon: true,
            withSections: true,
          })}
        >
          {renderSection}
        </Menu>
      </Popover>
    </MenuTrigger>
  )
}

function renderOption(option: MockOption) {
  return <MenuItem icon={option.icon}>{option.textValue}</MenuItem>
}

function renderSection(section: MockOptionsSection) {
  return (
    <MenuSection id={section.id}>
      <MenuSectionHeader>{section.textValue}</MenuSectionHeader>
      <Collection items={section.items}>{renderOption}</Collection>
    </MenuSection>
  )
}
