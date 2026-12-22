import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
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
import ComboBoxWithConform from './examples/with-conform'
import ComboBoxWithFormik from './examples/with-formik'
import ComboBoxWithFormisch from './examples/with-formisch'
import ComboBoxWithReactHookForm from './examples/with-react-hook-form'
import ComboBoxWithTanStackForm from './examples/with-tanstack-form'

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

describe.each([
    { Example: ComboBoxWithReactHookForm, library: 'React Hook Form' },
    { Example: ComboBoxWithTanStackForm, library: 'TanStack Form' },
    { Example: ComboBoxWithConform, library: 'Conform' },
    { Example: ComboBoxWithFormisch, library: 'Formisch' },
    { Example: ComboBoxWithFormik, library: 'Formik' },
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

    test("marks it required, and shows no error before it's submitted", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('combobox', { name: 'License' })

        await control.fill('MI')
        await screen.getByRole('option', { name: 'MIT' }).click()
        await control.fill('')
        await userEvent.tab()

        await expect.element(screen.getByText('Choose a license')).not.toBeInTheDocument()
        await expect.element(control).toBeRequired()
        await expect.element(control).not.toBeInvalid()
    })

    test("shows its error, focuses it and doesn't submit when a submit fails", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('combobox', { name: 'License' })

        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.element(screen.getByText('Choose a license')).toBeVisible()
        await expect.element(control).toHaveAccessibleDescription('Choose a license')
        await expect.element(control).toBeInvalid()
        await expect.element(control).toHaveFocus()
        expect(onSubmit).not.toHaveBeenCalled()
    })

    test('focuses it again when another submit fails', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('combobox', { name: 'License' })
        await screen.getByRole('button', { name: 'Publish' }).click()
        await expect.element(control).toHaveFocus()

        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.element(control).toHaveFocus()
    })

    test("clears its error as soon as it's fixed, and shows it again once it's broken", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('combobox', { name: 'License' })
        await screen.getByRole('button', { name: 'Publish' }).click()
        await expect.element(screen.getByText('Choose a license')).toBeVisible()

        await control.fill('MI')
        await screen.getByRole('option', { name: 'MIT' }).click()

        await expect.element(screen.getByText('Choose a license')).not.toBeInTheDocument()
        await expect.element(control).not.toBeInvalid()

        await control.fill('')

        await expect.element(screen.getByText('Choose a license')).toBeVisible()
    })

    test('submits its value', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('combobox', { name: 'License' })

        await control.fill('MI')
        await screen.getByRole('option', { name: 'MIT' }).click()
        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.poll(() => onSubmit).toHaveBeenCalledExactlyOnceWith({ license: 'mit' })
        await expect.element(screen.getByText('Choose a license')).not.toBeInTheDocument()
    })

    test("submits its value once it's fixed after a failed submit", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('combobox', { name: 'License' })
        await screen.getByRole('button', { name: 'Publish' }).click()
        await expect.element(screen.getByText('Choose a license')).toBeVisible()

        await control.fill('MI')
        await screen.getByRole('option', { name: 'MIT' }).click()
        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.poll(() => onSubmit).toHaveBeenCalledExactlyOnceWith({ license: 'mit' })
    })
})
