import { render, screen, waitFor } from '@testing-library/react'
import { getMockOptions } from '@ui-kit.ai/mocks'
import { userEvent } from '@vitest/browser/context'
import { expect, test } from 'vitest'

import { Select, SelectButton } from './select'
import { describeElement, ringedElements } from './test-helpers'

test('the trigger alone carries the focus ring', async () => {
  render(
    <Select
      aria-label='City'
      items={getMockOptions<'listbox'>()}
    />
  )

  await userEvent.tab()

  const trigger = document.activeElement
  if (trigger?.tagName !== 'BUTTON') {
    throw new Error(`Tab landed on ${trigger == null ? 'nothing' : describeElement(trigger)}, not the trigger`)
  }

  expect(ringedElements(), 'the trigger alone carries the ring').toEqual([describeElement(trigger)])
})

test('the trigger shows a down chevron while closed and an up chevron once open', async () => {
  render(
    <Select
      aria-label='City'
      items={getMockOptions<'listbox'>()}
    />
  )
  const trigger = screen.getByRole('button')
  expect(trigger.querySelector('.lucide-chevron-down')).not.toBeNull()

  await userEvent.click(trigger)

  await waitFor(() => {
    expect(trigger.querySelector('.lucide-chevron-up')).not.toBeNull()
    expect(trigger.querySelector('.lucide-chevron-down')).toBeNull()
  })
})

test('a slotRight the consumer passes replaces the chevrons', () => {
  render(
    <Select
      aria-label='City'
      items={getMockOptions<'listbox'>()}
    >
      <SelectButton slotRight={<svg data-testid='custom-icon' />} />
    </Select>
  )

  expect(screen.getByTestId('custom-icon')).toBeInTheDocument()
})
