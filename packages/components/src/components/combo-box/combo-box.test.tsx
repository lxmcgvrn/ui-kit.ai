import { render, screen, waitFor } from '@testing-library/react'
import { getMockOptions } from '@ui-kit.ai/mocks'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'

import { ListBox, ListBoxItem } from '../list-box/list-box'
import { Popover } from '../popover/popover'
import { ComboBox, ComboBoxButton, ComboBoxFieldGroup, ComboBoxInput } from './combo-box'

/** Renders the options the combo box holds. */
function Options() {
  return (
    <Popover>
      <ListBox>{renderOption}</ListBox>
    </Popover>
  )
}
Options.displayName = 'Options'

function renderOption(option: { textValue: string }) {
  return <ListBoxItem>{option.textValue}</ListBoxItem>
}

test('the trigger shows a down chevron while closed and an up chevron once open', async () => {
  render(
    <ComboBox
      aria-label='City'
      items={getMockOptions()}
    >
      <ComboBoxFieldGroup>
        <ComboBoxInput />
        <ComboBoxButton aria-label='Show options' />
      </ComboBoxFieldGroup>
      <Options />
    </ComboBox>
  )
  const trigger = screen.getByRole('button', { name: 'Show options' })
  expect(trigger.querySelector('.lucide-chevron-down')).not.toBeNull()

  await userEvent.click(trigger)

  await waitFor(() => {
    expect(trigger.querySelector('.lucide-chevron-up')).not.toBeNull()
    expect(trigger.querySelector('.lucide-chevron-down')).toBeNull()
  })
})
