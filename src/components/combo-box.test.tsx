import { render, screen, waitFor } from '@testing-library/react'
import { getMockOptions } from '@ui-kit.ai/mocks'
import { userEvent } from '@vitest/browser/context'
import { expect, test } from 'vitest'

import { ComboBox, ComboBoxButton, ComboBoxFieldGroup, ComboBoxInput } from './combo-box'

test('the trigger shows a down chevron while closed and an up chevron once open', async () => {
  render(
    <ComboBox
      aria-label='City'
      items={getMockOptions<'listbox'>()}
    >
      <ComboBoxFieldGroup>
        <ComboBoxInput />
        <ComboBoxButton aria-label='Show options' />
      </ComboBoxFieldGroup>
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
