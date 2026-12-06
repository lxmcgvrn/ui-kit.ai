'use client'

import { ListBox, ListBoxItem } from '@ui-kit.ai/components'
import { getMockOptions, type MockOption } from '@ui-kit.ai/mocks'

export default function ListBoxDefault() {
  return (
    <ListBox
      aria-label='Produce'
      items={getMockOptions({ withIcon: true })}
      selectionMode='single'
    >
      {renderOption}
    </ListBox>
  )
}

function renderOption(option: MockOption) {
  return <ListBoxItem icon={option.icon}>{option.textValue}</ListBoxItem>
}
