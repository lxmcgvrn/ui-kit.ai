import { parseDate } from '@internationalized/date'
import { render, screen, waitFor } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'

import { FieldButtonClear } from '../field-button-clear/field-button-clear'
import { FieldGroup } from '../field-group/field-group'
import { DateField, DateInput } from './date-field'

function renderClearableDateField(defaultValue: null | ReturnType<typeof parseDate>, onChange?: (value: unknown) => void) {
  render(
    <DateField
      aria-label='Date'
      defaultValue={defaultValue}
      onChange={onChange}
    >
      <FieldGroup>
        <DateInput isBorderless />
        <FieldButtonClear />
      </FieldGroup>
    </DateField>
  )
}

test('the clear button empties the field', async () => {
  const onChange = vi.fn()
  renderClearableDateField(parseDate('2026-08-18'), onChange)

  await userEvent.click(screen.getByRole('button', { name: 'Clear' }))

  expect(onChange).toHaveBeenCalledWith(null)
})

test('there is no clear button while the field is empty', () => {
  renderClearableDateField(null)

  expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument()
})

test('clearing the field takes the clear button away', async () => {
  renderClearableDateField(parseDate('2026-08-18'))

  await userEvent.click(screen.getByRole('button', { name: 'Clear' }))

  await waitFor(() => {
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument()
  })
})
