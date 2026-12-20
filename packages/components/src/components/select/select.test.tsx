import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { Label } from '../label/label'
import { Select, SelectButton } from './select'

const items = [
    { icon: <svg data-testid='apple-icon' />, id: 'apple', textValue: 'Apple' },
    { id: 'pear', textValue: 'Pear' },
]

const children = (
    <>
        <Label>Fruit</Label>
        <SelectButton />
    </>
)

test('shows its placeholder until the user picks an option', async () => {
    const onChange = vi.fn()
    const screen = await render(
        <Select
            items={items}
            onChange={onChange}
            placeholder='Pick a fruit'
        >
            {children}
        </Select>
    )
    const button = screen.getByRole('button')
    await expect.element(button).toHaveTextContent('Pick a fruit')

    await userEvent.click(button)
    await userEvent.click(screen.getByRole('option', { name: 'Apple' }))

    await expect.element(button).toHaveTextContent('Apple')
    expect(onChange).toHaveBeenCalledExactlyOnceWith('apple')
})

test('shows a new `value`', async () => {
    const screen = await render(
        <Select
            items={items}
            value='apple'
        >
            {children}
        </Select>
    )

    await screen.rerender(
        <Select
            items={items}
            value='pear'
        >
            {children}
        </Select>
    )

    await expect.element(screen.getByRole('button')).toHaveTextContent('Pear')
})

test('goes back to its `defaultValue` when its form is reset', async () => {
    const screen = await render(
        <form>
            <Select
                defaultValue='apple'
                items={items}
            >
                {children}
            </Select>
            <Button type='reset'>Reset</Button>
        </form>
    )
    const button = screen.getByRole('button', { name: /Fruit/ })

    await userEvent.click(button)
    await userEvent.click(screen.getByRole('option', { name: 'Pear' }))
    await expect.element(button).toHaveTextContent('Pear')
    await userEvent.click(screen.getByRole('button', { name: 'Reset' }))

    await expect.element(button).toHaveTextContent('Apple')
})

test("shows the selected option's icon", async () => {
    const screen = await render(
        <Select
            defaultValue='apple'
            items={items}
        >
            {children}
        </Select>
    )

    await expect.element(screen.getByRole('button').getByTestId('apple-icon')).toBeInTheDocument()
})
