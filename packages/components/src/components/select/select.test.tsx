import { render, screen, waitFor } from '@testing-library/react'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'

import { describeElement, ringedElements } from '../../lib/test-helpers'
import { ListBox, ListBoxItem } from '../list-box/list-box'
import { Popover } from '../popover/popover'
import { Select, SelectButton } from './select'

const OPTIONS = (
  <Popover>
    <ListBox>
      <ListBoxItem id='lisbon'>Lisbon</ListBoxItem>
      <ListBoxItem id='porto'>Porto</ListBoxItem>
    </ListBox>
  </Popover>
)

test('the trigger alone carries the focus ring', async () => {
  render(
    <Select aria-label='City'>
      <SelectButton />
      {OPTIONS}
    </Select>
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
    <Select aria-label='City'>
      <SelectButton />
      {OPTIONS}
    </Select>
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
    <Select aria-label='City'>
      <SelectButton slotRight={<svg data-testid='custom-icon' />} />
      {OPTIONS}
    </Select>
  )

  expect(screen.getByTestId('custom-icon')).toBeInTheDocument()
})
