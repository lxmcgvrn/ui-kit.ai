import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import CheckboxGroupWithConform from './examples/with-conform'
import CheckboxGroupWithFormik from './examples/with-formik'
import CheckboxGroupWithFormisch from './examples/with-formisch'
import CheckboxGroupWithReactHookForm from './examples/with-react-hook-form'
import CheckboxGroupWithTanStackForm from './examples/with-tanstack-form'

describe.each([
    { Example: CheckboxGroupWithReactHookForm, library: 'React Hook Form' },
    { Example: CheckboxGroupWithTanStackForm, library: 'TanStack Form' },
    { Example: CheckboxGroupWithConform, library: 'Conform' },
    { Example: CheckboxGroupWithFormisch, library: 'Formisch' },
    { Example: CheckboxGroupWithFormik, library: 'Formik' },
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
        const control = screen.getByRole('checkbox', { name: 'Releases' })

        await screen.getByText('Releases').click()
        await screen.getByText('Releases').click()
        await userEvent.tab()

        await expect.element(screen.getByText('Choose at least one')).not.toBeInTheDocument()
        await expect.element(control).toBeRequired()
        await expect.element(control).not.toBeInvalid()
    })

    test("shows its error, focuses it and doesn't submit when a submit fails", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('checkbox', { name: 'Releases' })

        await screen.getByRole('button', { name: 'Save' }).click()

        await expect.element(screen.getByText('Choose at least one')).toBeVisible()
        await expect.element(control).toHaveAccessibleDescription('Choose at least one')
        await expect.element(control).toBeInvalid()
        await expect.element(control).toHaveFocus()
        expect(onSubmit).not.toHaveBeenCalled()
    })

    test('focuses it again when another submit fails', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('checkbox', { name: 'Releases' })
        await screen.getByRole('button', { name: 'Save' }).click()
        await expect.element(control).toHaveFocus()

        await screen.getByRole('button', { name: 'Save' }).click()

        await expect.element(control).toHaveFocus()
    })

    test("clears its error as soon as it's fixed, and shows it again once it's broken", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('checkbox', { name: 'Releases' })
        await screen.getByRole('button', { name: 'Save' }).click()
        await expect.element(screen.getByText('Choose at least one')).toBeVisible()

        await screen.getByText('Releases').click()

        await expect.element(screen.getByText('Choose at least one')).not.toBeInTheDocument()
        await expect.element(control).not.toBeInvalid()

        await screen.getByText('Releases').click()

        await expect.element(screen.getByText('Choose at least one')).toBeVisible()
    })

    test('submits its value', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)

        await screen.getByText('Releases').click()
        await screen.getByRole('button', { name: 'Save' }).click()

        await expect.poll(() => onSubmit).toHaveBeenCalledExactlyOnceWith({ events: ['releases'] })
        await expect.element(screen.getByText('Choose at least one')).not.toBeInTheDocument()
    })

    test("submits its value once it's fixed after a failed submit", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        await screen.getByRole('button', { name: 'Save' }).click()
        await expect.element(screen.getByText('Choose at least one')).toBeVisible()

        await screen.getByText('Releases').click()
        await screen.getByRole('button', { name: 'Save' }).click()

        await expect.poll(() => onSubmit).toHaveBeenCalledExactlyOnceWith({ events: ['releases'] })
    })

    test('submits every checked value', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)

        await screen.getByText('Releases').click()
        await screen.getByText('Security advisories').click()
        await screen.getByRole('button', { name: 'Save' }).click()

        await expect
            .poll(() => onSubmit)
            .toHaveBeenCalledExactlyOnceWith({ events: ['releases', 'advisories'] })
    })
})
