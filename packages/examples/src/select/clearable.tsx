'use client'

import { FieldButtonClear, Label, ListBox, ListBoxItem, Popover, Select, SelectButton } from '@ui-kit.ai/components'
import { getMockOptions, type MockOption } from '@ui-kit.ai/mocks'

export default function SelectClearable() {
  return (
    <Select>
      <Label>This is a label for a field</Label>
      {/* The trigger is a button, so the clear button overlays it instead of nesting. */}
      <SelectButton className='pr-13' />
      <FieldButtonClear className='absolute right-7 bottom-1.5' />
      <Popover>
        <ListBox items={getMockOptions({ withIcon: true })}>{renderOption}</ListBox>
      </Popover>
    </Select>
  )
}

function renderOption(option: MockOption) {
  return <ListBoxItem icon={option.icon}>{option.textValue}</ListBoxItem>
}
