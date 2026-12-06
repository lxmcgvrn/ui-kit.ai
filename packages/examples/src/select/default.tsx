'use client'

import { Description, Label, ListBox, ListBoxItem, Popover, Select, SelectButton } from '@ui-kit.ai/components'
import { getMockOptions, type MockOption } from '@ui-kit.ai/mocks'

export default function SelectDefault() {
  return (
    <Select>
      <Label>This is a label for a field</Label>
      <SelectButton />
      <Description>This is a description for a field</Description>
      <Popover>
        <ListBox items={getMockOptions({ withIcon: true })}>{renderOption}</ListBox>
      </Popover>
    </Select>
  )
}

function renderOption(option: MockOption) {
  return <ListBoxItem icon={option.icon}>{option.textValue}</ListBoxItem>
}
