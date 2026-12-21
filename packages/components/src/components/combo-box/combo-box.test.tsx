import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { Label } from '../label/label'
import {
    ComboBox,
    ComboBoxButton,
    ComboBoxClearButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
} from './combo-box'
import ComboBoxWithReactHookForm from './examples/with-react-hook-form'

const items = [
    { icon: <svg data-testid='apple-icon' />, id: 'apple', textValue: 'Apple' },
    { id: 'pear', textValue: 'Pear' },
]

const children = (
    <>
        <Label>Fruit</Label>
        <ComboBoxFieldGroup>
            <ComboBoxInput />
            <ComboBoxClearButton />
            <ComboBoxButton />
        </ComboBoxFieldGroup>
    </>
)

test('opens its list when its input is clicked', async () => {
    const screen = await render(<ComboBox items={items}>{children}</ComboBox>)

    await userEvent.click(screen.getByRole('combobox'))

    await expect.element(screen.getByRole('option', { name: 'Pear' })).toBeVisible()
})

test('lists the options that match what is typed, and selects one', async () => {
    const onChange = vi.fn()
    const screen = await render(
        <ComboBox
            items={items}
            onChange={onChange}
        >
            {children}
        </ComboBox>
    )

    await userEvent.type(screen.getByRole('combobox'), 'pe')
    await expect.element(screen.getByRole('option', { name: 'Apple' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('option', { name: 'Pear' }))

    await expect.element(screen.getByRole('combobox')).toHaveValue('Pear')
    expect(onChange).toHaveBeenCalledExactlyOnceWith('pear')
})

test('shows a new `value`', async () => {
    const screen = await render(
        <ComboBox
            items={items}
            value='apple'
        >
            {children}
        </ComboBox>
    )

    await screen.rerender(
        <ComboBox
            items={items}
            value='pear'
        >
            {children}
        </ComboBox>
    )

    await expect.element(screen.getByRole('combobox')).toHaveValue('Pear')
})

test('goes back to its `defaultValue` when its form is reset', async () => {
    const screen = await render(
        <form>
            <ComboBox
                defaultValue='apple'
                items={items}
            >
                {children}
            </ComboBox>
            <Button type='reset'>Reset</Button>
        </form>
    )

    await userEvent.click(screen.getByRole('button', { name: 'Clear' }))
    await expect.element(screen.getByRole('combobox')).toHaveValue('')
    await userEvent.click(screen.getByRole('button', { name: 'Reset' }))

    await expect.element(screen.getByRole('combobox')).toHaveValue('Apple')
})

test("shows the selected option's icon", async () => {
    const screen = await render(
        <ComboBox
            defaultValue='apple'
            items={items}
        >
            {children}
        </ComboBox>
    )

    await expect.element(screen.getByTestId('apple-icon')).toBeInTheDocument()
})

test('clears its value', async () => {
    const onChange = vi.fn()
    const screen = await render(
        <ComboBox
            defaultValue='apple'
            items={items}
            onChange={onChange}
        >
            {children}
        </ComboBox>
    )

    await userEvent.click(screen.getByRole('button', { name: 'Clear' }))

    await expect.element(screen.getByRole('combobox')).toHaveValue('')
    expect(onChange).toHaveBeenCalledExactlyOnceWith(null)
})

test.each([{ isDisabled: true }, { isReadOnly: true }])(
    'cannot be cleared with %o',
    async (props) => {
        const screen = await render(
            <ComboBox
                {...props}
                defaultValue='apple'
                items={items}
            >
                {children}
            </ComboBox>
        )

        await expect.element(screen.getByRole('button', { name: 'Clear' })).toBeDisabled()
    }
)

test('with React Hook Form, focuses its input and shows its error when a submit fails', async () => {
    const screen = await render(<ComboBoxWithReactHookForm />)

    await screen.getByRole('button', { name: 'Publish' }).click()

    await expect.element(screen.getByText('Choose a license')).toBeVisible()
    await expect.element(screen.getByRole('combobox', { name: 'License' })).toHaveFocus()
})

test('with React Hook Form, clears its error once an option is chosen', async () => {
    const screen = await render(<ComboBoxWithReactHookForm />)
    await screen.getByRole('button', { name: 'Publish' }).click()
    await expect.element(screen.getByText('Choose a license')).toBeVisible()

    await screen.getByRole('combobox', { name: 'License' }).fill('MI')
    await screen.getByRole('option', { name: 'MIT' }).click()

    await expect.element(screen.getByText('Choose a license')).not.toBeInTheDocument()
})
