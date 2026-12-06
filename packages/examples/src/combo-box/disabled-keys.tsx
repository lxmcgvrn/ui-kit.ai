'use client'

import {
  Collection,
  ComboBox,
  ComboBoxButton,
  ComboBoxFieldGroup,
  ComboBoxInput,
  Description,
  FieldButtonClear,
  Label,
  ListBox,
  ListBoxItem,
  ListBoxSection,
  ListBoxSectionHeader,
  Popover,
} from '@ui-kit.ai/components'
import { getMockOptions, type MockOption, type MockOptionsSection } from '@ui-kit.ai/mocks'
import { LucideSearch } from 'lucide-react'

export default function ComboBoxDisabledKeys() {
  return (
    <ComboBox
      defaultItems={getMockOptions({
        withIcon: true,
        withSections: true,
      })}
      disabledKeys={['carrot', 'spinach']}
    >
      <Label>This is a label for a field</Label>
      <ComboBoxFieldGroup>
        <ComboBoxInput
          icon={<LucideSearch />}
          isBorderless
          placeholder='Type to search...'
        />
        <FieldButtonClear />
        <ComboBoxButton />
      </ComboBoxFieldGroup>
      <Description>This is a description for a field</Description>
      <Popover>
        <ListBox>{renderSection}</ListBox>
      </Popover>
    </ComboBox>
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
