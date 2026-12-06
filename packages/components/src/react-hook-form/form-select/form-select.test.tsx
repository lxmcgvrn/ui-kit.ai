import { render, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { assert, expect, it, vi } from 'vitest'

import { Button } from '../../components/button/button'
import { Label } from '../../components/label/label'
import { ListBox, ListBoxItem } from '../../components/list-box/list-box'
import { Popover } from '../../components/popover/popover'
import { SelectButton } from '../../components/select/select'
import { FormResetOnSubmit } from '../form-reset-on-submit/form-reset-on-submit'
import { Form } from '../form/form'
import { FormSelect } from './form-select'

/** The one option the select offers. */
function Options() {
  return (
    <Popover>
      <ListBox>
        <ListBoxItem id='abc123'>abc123</ListBoxItem>
      </ListBox>
    </Popover>
  )
}
Options.displayName = 'Options'

it('submits form with `FormSelect`', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockImplementation(() => null)

  const { getAllByRole, getByLabelText, getByRole, getByText } = render(
    <Form onSubmit={onSubmit}>
      <FormSelect name='select'>
        <Label>Select</Label>
        <SelectButton />
        <Options />
      </FormSelect>
      <Button type='submit'>Submit</Button>
    </Form>
  )

  const field = getByLabelText('Select', {
    selector: 'button',
  })
  await user.click(field)

  expect(getByRole('listbox')).toBeInTheDocument()

  const [option] = getAllByRole('option')
  assert(option, 'expected at least one option')
  await user.click(option)

  const button = getByText('Submit')
  await user.click(button)

  expect(onSubmit).toHaveBeenCalledWith({ select: 'abc123' }, expect.anything())
})

it('`FormSelect` clears when reset after submission', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockImplementation(() => null)

  const { getAllByRole, getByLabelText, getByRole, getByText } = render(
    <Form onSubmit={onSubmit}>
      <FormResetOnSubmit />
      <FormSelect name='select'>
        <Label>Select</Label>
        <SelectButton />
        <Options />
      </FormSelect>
      <Button type='submit'>Submit</Button>
    </Form>
  )

  const field = getByLabelText('Select', {
    selector: 'button',
  })
  await user.click(field)

  expect(getByRole('listbox')).toBeInTheDocument()

  const [option] = getAllByRole('option')
  assert(option, 'expected at least one option')
  await user.click(option)

  expect(field).toHaveTextContent('abc123')

  const button = getByText('Submit')
  await user.click(button)

  expect(onSubmit).toHaveBeenCalledWith({ select: 'abc123' }, expect.anything())

  await waitFor(() => {
    expect(field).not.toHaveTextContent('abc123')
  })
})

it('handles `defaultValues` prop passed to `Form` correctly with `FormSelect`', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockImplementation(() => null)

  const { getByLabelText, getByText } = render(
    <Form
      onSubmit={onSubmit}
      options={{
        defaultValues: {
          select: 'abc123',
        },
      }}
    >
      <FormSelect name='select'>
        <Label>Select</Label>
        <SelectButton />
        <Options />
      </FormSelect>
      <Button type='submit'>Submit</Button>
    </Form>
  )

  const field = getByLabelText('Select')
  expect(field).toHaveTextContent('abc123')

  const button = getByText('Submit')
  await user.click(button)

  expect(onSubmit).toHaveBeenCalledWith({ select: 'abc123' }, expect.anything())
})

it('handles `value` prop passed to `FormSelect`', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockImplementation(() => null)

  const { getByLabelText, getByText } = render(
    <Form onSubmit={onSubmit}>
      <FormSelect
        name='select'
        value='abc123'
      >
        <Label>Select</Label>
        <SelectButton />
        <Options />
      </FormSelect>
      <Button type='submit'>Submit</Button>
    </Form>
  )

  const field = getByLabelText('Select')
  expect(field).toHaveTextContent('abc123')

  const button = getByText('Submit')
  await user.click(button)

  expect(onSubmit).toHaveBeenCalledWith({ select: 'abc123' }, expect.anything())
})

it('handles `defaultValue` prop passed to `FormSelect`', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn().mockImplementation(() => null)

  const { getByLabelText, getByText } = render(
    <Form onSubmit={onSubmit}>
      <FormSelect
        defaultValue='abc123'
        name='select'
      >
        <Label>Select</Label>
        <SelectButton />
        <Options />
      </FormSelect>
      <Button type='submit'>Submit</Button>
    </Form>
  )

  const field = getByLabelText('Select')
  expect(field).toHaveTextContent('abc123')

  const button = getByText('Submit')
  await user.click(button)

  expect(onSubmit).toHaveBeenCalledWith({ select: 'abc123' }, expect.anything())
})
