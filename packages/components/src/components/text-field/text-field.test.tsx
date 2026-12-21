import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { FieldGroup } from '../field-group/field-group'
import { Input } from '../input/input'
import { Label } from '../label/label'
import TextFieldWithReactHookForm from './examples/with-react-hook-form'
import {
    TextField,
    TextFieldClearButton,
    TextFieldCopyButton,
    TextFieldVisibilityButton,
} from './text-field'

const children = (
    <>
        <Label>City</Label>
        <FieldGroup>
            <Input />
            <TextFieldClearButton />
            <TextFieldCopyButton />
            <TextFieldVisibilityButton />
        </FieldGroup>
    </>
)

test('starts with its `defaultValue`, and keeps what is typed', async () => {
    const onChange = vi.fn()
    const screen = await render(
        <TextField
            defaultValue='Pari'
            onChange={onChange}
        >
            {children}
        </TextField>
    )

    await userEvent.type(screen.getByLabelText('City'), 's')

    await expect.element(screen.getByLabelText('City')).toHaveValue('Paris')
    expect(onChange).toHaveBeenCalledExactlyOnceWith('Paris')
})

test('shows a new `value`', async () => {
    const screen = await render(<TextField value='Paris'>{children}</TextField>)

    await screen.rerender(<TextField value='Rome'>{children}</TextField>)

    await expect.element(screen.getByLabelText('City')).toHaveValue('Rome')
})

test('keeps its `value` when a change is ignored', async () => {
    const onChange = vi.fn()
    const screen = await render(
        <TextField
            onChange={onChange}
            value='Pari'
        >
            {children}
        </TextField>
    )

    await userEvent.type(screen.getByLabelText('City'), 's')

    expect(onChange).toHaveBeenCalledExactlyOnceWith('Paris')
    await expect.element(screen.getByLabelText('City')).toHaveValue('Pari')
})

test('goes back to its `defaultValue` when its form is reset', async () => {
    const screen = await render(
        <form>
            <TextField defaultValue='Pari'>{children}</TextField>
            <Button type='reset'>Reset</Button>
        </form>
    )

    await userEvent.type(screen.getByLabelText('City'), 's')
    await userEvent.click(screen.getByRole('button', { name: 'Reset' }))

    await expect.element(screen.getByLabelText('City')).toHaveValue('Pari')
})

test('clears its value', async () => {
    const onChange = vi.fn()
    const screen = await render(
        <TextField
            defaultValue='Paris'
            onChange={onChange}
        >
            {children}
        </TextField>
    )

    await userEvent.click(screen.getByRole('button', { name: 'Clear' }))

    await expect.element(screen.getByLabelText('City')).toHaveValue('')
    expect(onChange).toHaveBeenCalledExactlyOnceWith('')
})

test.each([{ isDisabled: true }, { isReadOnly: true }])(
    'cannot be cleared with %o',
    async (props) => {
        const screen = await render(
            <TextField
                {...props}
                defaultValue='Paris'
            >
                {children}
            </TextField>
        )

        await expect.element(screen.getByRole('button', { name: 'Clear' })).toBeDisabled()
    }
)

test('copies what was typed', async () => {
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    const screen = await render(<TextField defaultValue='Pari'>{children}</TextField>)

    await userEvent.type(screen.getByLabelText('City'), 's')
    await userEvent.click(screen.getByRole('button', { name: 'Copy to clipboard' }))

    expect(writeText).toHaveBeenCalledExactlyOnceWith('Paris')
})

test('shows and hides a password', async () => {
    const screen = await render(<TextField type='password'>{children}</TextField>)

    await userEvent.click(screen.getByRole('button', { name: 'Show' }))
    await expect.element(screen.getByLabelText('City')).toHaveAttribute('type', 'text')

    await userEvent.click(screen.getByRole('button', { name: 'Hide' }))
    await expect.element(screen.getByLabelText('City')).toHaveAttribute('type', 'password')
})

test('with React Hook Form, focuses its input and shows its error when a submit fails', async () => {
    const screen = await render(<TextFieldWithReactHookForm />)

    await screen.getByRole('button', { name: 'Publish' }).click()

    await expect.element(screen.getByText('Enter a package name')).toBeVisible()
    await expect.element(screen.getByRole('textbox', { name: 'Package name' })).toHaveFocus()
})

test("with React Hook Form, clears its error once it's filled in", async () => {
    const screen = await render(<TextFieldWithReactHookForm />)
    await screen.getByRole('button', { name: 'Publish' }).click()
    await expect.element(screen.getByText('Enter a package name')).toBeVisible()

    await screen.getByRole('textbox', { name: 'Package name' }).fill('paperkite')

    await expect.element(screen.getByText('Enter a package name')).not.toBeInTheDocument()
})
