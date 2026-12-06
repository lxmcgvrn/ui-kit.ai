'use client'

import {
  Collection,
  Description,
  Label,
  ListBox,
  ListBoxItem,
  ListBoxSection,
  ListBoxSectionHeader,
  Popover,
  Select,
  SelectButton,
} from '@ui-kit.ai/components'
import { getMockOptions, type MockOption, type MockOptionsSection } from '@ui-kit.ai/mocks'

export default function SelectDisabledKeys() {
  return (
    <Select disabledKeys={['carrot', 'spinach']}>
      <Label>This is a label for a field</Label>
      <SelectButton />
      <Description>This is a description for a field</Description>
      <Popover>
        <ListBox
          items={getMockOptions({
            withIcon: true,
            withSections: true,
          })}
        >
          {renderSection}
        </ListBox>
      </Popover>
    </Select>
  )
}

function renderOption(option: MockOption) {
  return <ListBoxItem icon={option.icon}>{option.textValue}</ListBoxItem>
}

function renderSection(section: MockOptionsSection) {
  return (
    <ListBoxSection id={section.id}>
      <ListBoxSectionHeader>{section.textValue}</ListBoxSectionHeader>
      <Collection items={section.items}>{renderOption}</Collection>
    </ListBoxSection>
  )
}
