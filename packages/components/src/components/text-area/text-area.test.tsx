import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import TextAreaWithReactHookForm from './examples/with-react-hook-form'

test('with React Hook Form, focuses its text area and shows its error when a submit fails', async () => {
    const screen = await render(<TextAreaWithReactHookForm />)

    await screen.getByRole('button', { name: 'Release' }).click()

    await expect.element(screen.getByText('Write the release notes')).toBeVisible()
    await expect.element(screen.getByRole('textbox', { name: 'Release notes' })).toHaveFocus()
})

test("with React Hook Form, clears its error once it's filled in", async () => {
    const screen = await render(<TextAreaWithReactHookForm />)
    await screen.getByRole('button', { name: 'Release' }).click()
    await expect.element(screen.getByText('Write the release notes')).toBeVisible()

    await screen.getByRole('textbox', { name: 'Release notes' }).fill('Fixes the build.')

    await expect.element(screen.getByText('Write the release notes')).not.toBeInTheDocument()
})
