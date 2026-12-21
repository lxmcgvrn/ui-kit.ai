import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import CheckboxGroupWithReactHookForm from './examples/with-react-hook-form'

test('with React Hook Form, focuses its first checkbox and shows its error when a submit fails', async () => {
    const screen = await render(<CheckboxGroupWithReactHookForm />)

    await screen.getByRole('button', { name: 'Save' }).click()

    await expect.element(screen.getByText('Choose at least one')).toBeVisible()
    await expect.element(screen.getByRole('checkbox', { name: 'Releases' })).toHaveFocus()
})

test('with React Hook Form, clears its error once a checkbox is checked', async () => {
    const screen = await render(<CheckboxGroupWithReactHookForm />)
    await screen.getByRole('button', { name: 'Save' }).click()
    await expect.element(screen.getByText('Choose at least one')).toBeVisible()

    await screen.getByText('Releases').click()

    await expect.element(screen.getByText('Choose at least one')).not.toBeInTheDocument()
})
