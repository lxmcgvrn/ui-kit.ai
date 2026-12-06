import { render, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { assert, expect, it, vi } from 'vitest'

import { Button } from '../../components/button/button'
import { ComboBoxInput } from '../../components/combo-box/combo-box'
import { Label } from '../../components/label/label'
import { ListBox, ListBoxItem } from '../../components/list-box/list-box'
import { Popover } from '../../components/popover/popover'
import { FormResetOnSubmit } from '../form-reset-on-submit/form-reset-on-submit'
import { Form } from '../form/form'
import { FormComboBox } from './form-combo-box'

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

it('submits form with `Form.ComboBox`', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockImplementation(() => null)

  const { getAllByRole, getByLabelText, getByRole, getByText } = render(
    <Form onSubmit={onSubmit}>
      <FormComboBox
        items={[{ id: 'abc123', textValue: 'abc123' }]}
        name='combobox'
      >
        <Label>ComboBox</Label>
        <ComboBoxInput />
        <Options />
      </FormComboBox>
      <Button type='submit'>Submit</Button>
    </Form>
  )

  const field = getByLabelText('ComboBox')
  await user.click(field)

  expect(getByRole('listbox')).toBeInTheDocument()

  const [option] = getAllByRole('option')
  assert(option, 'expected at least one option')
  await user.click(option)

  const button = getByText('Submit')
  await user.click(button)

  expect(onSubmit).toHaveBeenCalledWith({ combobox: 'abc123' }, expect.anything())
})

it('`Form.ComboBox` clears when reset after submission', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockImplementation(() => null)

  const { getAllByRole, getByLabelText, getByRole, getByText } = render(
    <Form onSubmit={onSubmit}>
      <FormResetOnSubmit />
      <FormComboBox
        items={[{ id: 'abc123', textValue: 'abc123' }]}
        name='combobox'
      >
        <Label>ComboBox</Label>
        <ComboBoxInput />
        <Options />
      </FormComboBox>
      <Button type='submit'>Submit</Button>
    </Form>
  )

  const field = getByLabelText('ComboBox')
  await user.click(field)

  expect(getByRole('listbox')).toBeInTheDocument()

  const [option] = getAllByRole('option')
  assert(option, 'expected at least one option')
  await user.click(option)

  expect(field).toHaveValue('abc123')

  const button = getByText('Submit')
  await user.click(button)

  expect(onSubmit).toHaveBeenCalledWith({ combobox: 'abc123' }, expect.anything())

  await waitFor(() => {
    expect(field).not.toHaveValue('abc123')
  })
})

it('handles `defaultValues` prop passed to `Form` correctly with `Form.ComboBox`', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockImplementation(() => null)

  const { getByLabelText, getByText } = render(
    <Form
      onSubmit={onSubmit}
      options={{
        defaultValues: {
          combobox: 'abc123',
        },
      }}
    >
      <FormComboBox
        items={[{ id: 'abc123', textValue: 'abc123' }]}
        name='combobox'
      >
        <Label>ComboBox</Label>
        <ComboBoxInput />
        <Options />
      </FormComboBox>
      <Button type='submit'>Submit</Button>
    </Form>
  )

  const field = getByLabelText('ComboBox')
  expect(field).toHaveValue('abc123')

  const button = getByText('Submit')
  await user.click(button)

  expect(onSubmit).toHaveBeenCalledWith({ combobox: 'abc123' }, expect.anything())
})

it('handles `value` prop passed to `Form.ComboBox`', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockImplementation(() => null)

  const { getByLabelText, getByText } = render(
    <Form onSubmit={onSubmit}>
      <FormComboBox
        items={[{ id: 'abc123', textValue: 'abc123' }]}
        name='combobox'
        value='abc123'
      >
        <Label>ComboBox</Label>
        <ComboBoxInput />
        <Options />
      </FormComboBox>
      <Button type='submit'>Submit</Button>
    </Form>
  )

  const field = getByLabelText('ComboBox')
  expect(field).toHaveValue('abc123')

  const button = getByText('Submit')
  await user.click(button)

  expect(onSubmit).toHaveBeenCalledWith({ combobox: 'abc123' }, expect.anything())
})

it('handles `defaultValue` prop passed to `Form.ComboBox`', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockImplementation(() => null)

  const { getByLabelText, getByText } = render(
    <Form onSubmit={onSubmit}>
      <FormComboBox
        defaultValue='abc123'
        items={[{ id: 'abc123', textValue: 'abc123' }]}
        name='combobox'
      >
        <Label>ComboBox</Label>
        <ComboBoxInput />
        <Options />
      </FormComboBox>
      <Button type='submit'>Submit</Button>
    </Form>
  )

  const field = getByLabelText('ComboBox')
  expect(field).toHaveValue('abc123')

  const button = getByText('Submit')
  await user.click(button)

  expect(onSubmit).toHaveBeenCalledWith({ combobox: 'abc123' }, expect.anything())
})

it('Filters with typeahead when filtering', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockImplementation(() => null)

  const { getAllByRole, getByLabelText, getByRole, getByText } = render(
    <Form onSubmit={onSubmit}>
      <FormComboBox
        defaultItems={[
          { id: 'p0', textValue: 'Urgent' },
          { id: 'p1', textValue: 'High' },
          { id: 'p2', textValue: 'Medium' },
          { id: 'p3', textValue: 'Low' },
        ]}
        name='combobox'
      >
        <Label>ComboBox</Label>
        <ComboBoxInput />
        <Options />
      </FormComboBox>
      <Button type='submit'>Submit</Button>
    </Form>
  )

  const field = getByLabelText('ComboBox')
  await user.click(field)
  await user.type(field, 'Urgent')

  expect(getByRole('listbox')).toBeInTheDocument()

  const options = getAllByRole('option')
  expect(options.length).toBe(1)
  const [option] = options
  assert(option, 'expected a matching option')
  await user.click(option)

  const button = getByText('Submit')
  await user.click(button)

  expect(onSubmit).toHaveBeenCalledWith({ combobox: 'p0' }, expect.anything())
})

it("Clearing combobox doesn't throw", async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockImplementation(() => null)

  const { getAllByRole, getByLabelText, getByRole, getByText } = render(
    <Form onSubmit={onSubmit}>
      <FormComboBox
        defaultItems={[
          { id: 'p0', textValue: 'Urgent' },
          { id: 'p1', textValue: 'High' },
          { id: 'p2', textValue: 'Medium' },
          { id: 'p3', textValue: 'Low' },
        ]}
        defaultValue={'p0'}
        name='combobox'
      >
        <Label>ComboBox</Label>
        <ComboBoxInput />
        <Options />
      </FormComboBox>
      <Button type='submit'>Submit</Button>
    </Form>
  )

  const field = getByLabelText('ComboBox')
  await user.click(field)
  await user.clear(field)
  await user.type(field, 'Urgent')

  expect(getByRole('listbox')).toBeInTheDocument()

  const options = getAllByRole('option')
  expect(options.length).toBe(1)
  const [option] = options
  assert(option, 'expected a matching option')
  await user.click(option)

  const button = getByText('Submit')
  await user.click(button)

  expect(onSubmit).toHaveBeenCalledWith({ combobox: 'p0' }, expect.anything())
})
