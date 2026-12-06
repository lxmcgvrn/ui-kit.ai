'use client'

import {
  ComboBox,
  ComboBoxButton,
  ComboBoxFieldGroup,
  ComboBoxInput,
  Description,
  FieldButtonClear,
  Label,
  ListBox,
  ListBoxItem,
  Popover,
} from '@ui-kit.ai/components'
import { getMockOptions, type MockOption } from '@ui-kit.ai/mocks'
import { LucideSearch } from 'lucide-react'

export default function ComboBoxDefault() {
  return (
    <ComboBox defaultItems={getMockOptions({ withIcon: true })}>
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
        <ListBox>{renderOption}</ListBox>
      </Popover>
    </ComboBox>
  )
}

function renderOption(option: MockOption) {
  return <ListBoxItem icon={option.icon}>{option.textValue}</ListBoxItem>
}
