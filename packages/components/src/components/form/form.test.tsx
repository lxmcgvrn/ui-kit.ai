import { createRef } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import FormDefault from './examples/default'
import FormServerErrors from './examples/server-errors'
import FormWithConform from './examples/with-conform'
import FormWithFormik from './examples/with-formik'
import FormWithFormisch from './examples/with-formisch'
import FormWithReactHookForm from './examples/with-react-hook-form'
import FormWithTanStackForm from './examples/with-tanstack-form'
import { Form } from './form'

test('focuses an invalid field and shows its error when a submit fails', async () => {
    const screen = await render(<FormDefault />)

    await screen.getByRole('button', { name: 'Publish' }).click()

    await expect.element(screen.getByRole('textbox', { name: 'Package name' })).toHaveFocus()
    await expect.element(screen.getByRole('textbox', { name: 'Package name' })).toBeInvalid()
})

test('shows its server errors on the fields they name', async () => {
    const screen = await render(<FormServerErrors />)

    await expect
        .element(screen.getByRole('textbox', { name: 'Package name' }))
        .toHaveAccessibleDescription('paperkite is already taken')
})

test('allows overriding its styles with `className`', async () => {
    const screen = await render(<Form aria-label='Publish' />)
    const form = screen.getByRole('form')
    await expect.element(form).toHaveClass('gap-4')

    await screen.rerender(
        <Form
            aria-label='Publish'
            className='gap-8'
        />
    )

    await expect.element(form).toHaveClass('gap-8')
    await expect.element(form).not.toHaveClass('gap-4')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLFormElement>()

    await render(<Form ref={ref} />)

    expect(ref.current?.tagName).toBe('FORM')
})

describe.each([
    { Example: FormWithReactHookForm, library: 'React Hook Form' },
    { Example: FormWithTanStackForm, library: 'TanStack Form' },
    { Example: FormWithConform, library: 'Conform' },
    { Example: FormWithFormisch, library: 'Formisch' },
    { Example: FormWithFormik, library: 'Formik' },
])('with $library', ({ Example }) => {
    beforeEach(() => {
        vi.spyOn(console, 'error')
        vi.spyOn(console, 'warn')
    })

    afterEach(() => {
        expect(console.error).not.toHaveBeenCalled()
        expect(console.warn).not.toHaveBeenCalled()
    })

    test("marks its fields required, and shows no errors before it's submitted", async () => {
        const screen = await render(<Example />)
        const email = screen.getByRole('textbox', { name: 'Email address' })

        await email.fill('kite')
        await email.fill('')
        await userEvent.tab()

        await expect.element(screen.getByText('Enter their email address')).not.toBeInTheDocument()
        await expect.element(email).toBeRequired()
        await expect.element(email).not.toBeInvalid()
        await expect.element(screen.getByRole('textbox', { name: 'Username' })).toBeRequired()
    })

    test("shows every error, focuses the first invalid field and doesn't submit when a submit fails", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const email = screen.getByRole('textbox', { name: 'Email address' })
        const username = screen.getByRole('textbox', { name: 'Username' })

        await screen.getByRole('button', { name: 'Send invite' }).click()

        await expect.element(email).toHaveAccessibleDescription('Enter their email address')
        await expect.element(username).toHaveAccessibleDescription('Enter their username')
        await expect.element(email).toBeInvalid()
        await expect.element(username).toBeInvalid()
        await expect.element(email).toHaveFocus()
        expect(onSubmit).not.toHaveBeenCalled()
    })

    test("focuses the first invalid field when it isn't the first field", async () => {
        const screen = await render(<Example />)
        await screen.getByRole('textbox', { name: 'Email address' }).fill('kite@paperkite.dev')

        await screen.getByRole('button', { name: 'Send invite' }).click()

        await expect.element(screen.getByRole('textbox', { name: 'Username' })).toHaveFocus()
        await expect.element(screen.getByText('Enter their email address')).not.toBeInTheDocument()
    })

    test('clears each error as soon as its field is fixed', async () => {
        const screen = await render(<Example />)
        await screen.getByRole('button', { name: 'Send invite' }).click()
        await expect.element(screen.getByText('Enter their email address')).toBeVisible()

        await screen.getByRole('textbox', { name: 'Email address' }).fill('kite@paperkite.dev')

        await expect.element(screen.getByText('Enter their email address')).not.toBeInTheDocument()
        await expect.element(screen.getByText('Enter their username')).toBeVisible()
    })

    test('submits its values', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)

        await screen.getByRole('textbox', { name: 'Email address' }).fill('kite@paperkite.dev')
        await screen.getByRole('textbox', { name: 'Username' }).fill('kite')
        await screen.getByRole('button', { name: 'Send invite' }).click()

        await expect
            .poll(() => onSubmit)
            .toHaveBeenCalledExactlyOnceWith({ email: 'kite@paperkite.dev', username: 'kite' })
    })

    test('submits with Enter, as its button does', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)

        await screen.getByRole('textbox', { name: 'Email address' }).fill('kite@paperkite.dev')
        await screen.getByRole('textbox', { name: 'Username' }).fill('kite')
        await userEvent.keyboard('{Enter}')

        await expect
            .poll(() => onSubmit)
            .toHaveBeenCalledExactlyOnceWith({ email: 'kite@paperkite.dev', username: 'kite' })
    })
})
