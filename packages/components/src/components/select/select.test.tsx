import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { Label } from '../label/label'
import SelectWithConform from './examples/with-conform'
import SelectWithFormik from './examples/with-formik'
import SelectWithFormisch from './examples/with-formisch'
import SelectWithReactHookForm from './examples/with-react-hook-form'
import SelectWithTanStackForm from './examples/with-tanstack-form'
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

describe.each([
    { Example: SelectWithReactHookForm, library: 'React Hook Form' },
    { Example: SelectWithTanStackForm, library: 'TanStack Form' },
    { Example: SelectWithConform, library: 'Conform' },
    { Example: SelectWithFormisch, library: 'Formisch' },
    { Example: SelectWithFormik, library: 'Formik' },
])('with $library', ({ Example }) => {
    beforeEach(() => {
        vi.spyOn(console, 'error')
        vi.spyOn(console, 'warn')
    })

    afterEach(() => {
        expect(console.error).not.toHaveBeenCalled()
        expect(console.warn).not.toHaveBeenCalled()
        vi.restoreAllMocks()
    })

    test("shows no error before it's submitted", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('button', { name: /License/ })

        await control.click()
        await userEvent.keyboard('{Escape}')
        await userEvent.tab()

        await expect.element(screen.getByText('Choose a license')).not.toBeInTheDocument()
    })

    test("shows its error, focuses it and doesn't submit when a submit fails", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('button', { name: /License/ })

        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.element(screen.getByText('Choose a license')).toBeVisible()
        await expect.element(control).toHaveAccessibleDescription('Choose a license')
        await expect.element(control).toHaveFocus()
        expect(onSubmit).not.toHaveBeenCalled()
    })

    test('focuses it again when another submit fails', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('button', { name: /License/ })
        await screen.getByRole('button', { name: 'Publish' }).click()
        await expect.element(control).toHaveFocus()

        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.element(control).toHaveFocus()
    })

    test("clears its error as soon as it's fixed", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('button', { name: /License/ })
        await screen.getByRole('button', { name: 'Publish' }).click()
        await expect.element(screen.getByText('Choose a license')).toBeVisible()

        await control.click()
        await screen.getByRole('option', { name: 'MIT' }).click()

        await expect.element(screen.getByText('Choose a license')).not.toBeInTheDocument()
    })

    test('submits its value', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('button', { name: /License/ })

        await control.click()
        await screen.getByRole('option', { name: 'MIT' }).click()
        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.poll(() => onSubmit).toHaveBeenCalledExactlyOnceWith({ license: 'mit' })
        await expect.element(screen.getByText('Choose a license')).not.toBeInTheDocument()
    })

    test("submits its value once it's fixed after a failed submit", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('button', { name: /License/ })
        await screen.getByRole('button', { name: 'Publish' }).click()
        await expect.element(screen.getByText('Choose a license')).toBeVisible()

        await control.click()
        await screen.getByRole('option', { name: 'MIT' }).click()
        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.poll(() => onSubmit).toHaveBeenCalledExactlyOnceWith({ license: 'mit' })
    })
})
