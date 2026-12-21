import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import FormDefault from './examples/default'
import FormServerErrors from './examples/server-errors'
import FormWithReactHookForm from './examples/with-react-hook-form'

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

test('with React Hook Form, focuses the first invalid field when a submit fails', async () => {
    const screen = await render(<FormWithReactHookForm />)

    await screen.getByRole('button', { name: 'Send invite' }).click()

    await expect.element(screen.getByText('Enter their username')).toBeVisible()
    await expect.element(screen.getByText('Enter their email address')).toBeVisible()
    await expect.element(screen.getByRole('textbox', { name: 'Username' })).toHaveFocus()
})
