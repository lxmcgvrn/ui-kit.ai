import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { Description } from '../description/description'
import { FieldError } from '../field-error/field-error'
import { FieldGroup } from '../field-group/field-group'
import { Input } from '../input/input'
import { Label } from '../label/label'
import TextFieldWithConform from './examples/with-conform'
import TextFieldWithFormik from './examples/with-formik'
import TextFieldWithFormisch from './examples/with-formisch'
import TextFieldWithReactHookForm from './examples/with-react-hook-form'
import TextFieldWithTanStackForm from './examples/with-tanstack-form'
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

    await userEvent.type(screen.getByRole('textbox', { name: 'City' }), 's')

    await expect.element(screen.getByRole('textbox', { name: 'City' })).toHaveValue('Paris')
    expect(onChange).toHaveBeenCalledExactlyOnceWith('Paris')
})

test('shows a new `value`', async () => {
    const screen = await render(<TextField value='Paris'>{children}</TextField>)

    await screen.rerender(<TextField value='Rome'>{children}</TextField>)

    await expect.element(screen.getByRole('textbox', { name: 'City' })).toHaveValue('Rome')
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

    await userEvent.type(screen.getByRole('textbox', { name: 'City' }), 's')

    expect(onChange).toHaveBeenCalledExactlyOnceWith('Paris')
    await expect.element(screen.getByRole('textbox', { name: 'City' })).toHaveValue('Pari')
})

test('goes back to its `defaultValue` when its form is reset', async () => {
    const screen = await render(
        <form>
            <TextField defaultValue='Pari'>{children}</TextField>
            <Button type='reset'>Reset</Button>
        </form>
    )

    await userEvent.type(screen.getByRole('textbox', { name: 'City' }), 's')
    await screen.getByRole('button', { name: 'Reset' }).click()

    await expect.element(screen.getByRole('textbox', { name: 'City' })).toHaveValue('Pari')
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

    await screen.getByRole('button', { name: 'Clear' }).click()

    await expect.element(screen.getByRole('textbox', { name: 'City' })).toHaveValue('')
    expect(onChange).toHaveBeenCalledExactlyOnceWith('')
})

test.each([{ isDisabled: true }, { isReadOnly: true }])(
    "can't be typed in or cleared with %o",
    async (props) => {
        const screen = await render(
            <TextField
                {...props}
                defaultValue='Paris'
            >
                {children}
            </TextField>
        )

        await userEvent.tab()
        await userEvent.keyboard('s')

        await expect.element(screen.getByRole('textbox', { name: 'City' })).toHaveValue('Paris')
        await expect.element(screen.getByRole('button', { name: 'Clear' })).toBeDisabled()
    }
)

test('copies what was typed', async () => {
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    const screen = await render(<TextField defaultValue='Pari'>{children}</TextField>)

    await userEvent.type(screen.getByRole('textbox', { name: 'City' }), 's')
    await screen.getByRole('button', { name: 'Copy to clipboard' }).click()

    expect(writeText).toHaveBeenCalledExactlyOnceWith('Paris')
})

test('shows and hides a password', async () => {
    const screen = await render(<TextField type='password'>{children}</TextField>)

    await screen.getByRole('button', { name: 'Show' }).click()
    await expect
        .element(screen.getByRole('textbox', { name: 'City' }))
        .toHaveAttribute('type', 'text')

    await screen.getByRole('button', { name: 'Hide' }).click()
    await expect
        .element(screen.getByRole('textbox', { name: 'City' }))
        .toHaveAttribute('type', 'password')
})

test('is described by its description and its error', async () => {
    const screen = await render(
        <TextField isInvalid>
            {children}
            <Description>Where you live</Description>
            <FieldError>Enter a city</FieldError>
        </TextField>
    )

    await expect
        .element(screen.getByRole('textbox'))
        .toHaveAccessibleDescription('Where you live Enter a city')
})

test("gives each part's render props to `className` and `children`", async () => {
    const screen = await render(
        <TextField
            className={({ isDisabled }) => (isDisabled ? 'on' : 'off')}
            data-testid='field'
            isDisabled
        >
            {({ isDisabled }) => (
                <>
                    <Label>{isDisabled ? 'Disabled' : 'Enabled'}</Label>
                    <Input />
                    <TextFieldClearButton
                        className={({ isDisabled }) => (isDisabled ? 'on' : 'off')}
                    />
                </>
            )}
        </TextField>
    )

    await expect.element(screen.getByRole('textbox', { name: 'Disabled' })).toBeVisible()
    await expect.element(screen.getByTestId('field')).toHaveClass('on')
    await expect.element(screen.getByRole('button', { name: 'Clear' })).toHaveClass('on')
})

test("allows overriding each part's styles with `className`", async () => {
    const parts = (className: Record<string, string> = {}) => (
        <TextField
            aria-label='City'
            className={className.field}
            data-testid='field'
        >
            <TextFieldClearButton className={className.clearButton} />
            <TextFieldCopyButton className={className.copyButton} />
            <TextFieldVisibilityButton className={className.visibilityButton} />
        </TextField>
    )
    const screen = await render(parts())
    const field = screen.getByTestId('field')
    const clearButton = screen.getByRole('button', { name: 'Clear' })
    const copyButton = screen.getByRole('button', { name: 'Copy to clipboard' })
    const visibilityButton = screen.getByRole('button', { name: 'Hide' })
    await expect.element(field).toHaveClass('w-full')
    await expect.element(clearButton).toHaveClass('transition-opacity')
    await expect.element(copyButton).toHaveClass('px-1')
    await expect.element(visibilityButton).toHaveClass('px-1')

    await screen.rerender(
        parts({
            clearButton: 'transition-none',
            copyButton: 'px-2',
            field: 'w-64',
            visibilityButton: 'px-2',
        })
    )

    await expect.element(field).toHaveClass('w-64')
    await expect.element(field).not.toHaveClass('w-full')
    await expect.element(clearButton).toHaveClass('transition-none')
    await expect.element(clearButton).not.toHaveClass('transition-opacity')
    await expect.element(copyButton).toHaveClass('px-2')
    await expect.element(copyButton).not.toHaveClass('px-1')
    await expect.element(visibilityButton).toHaveClass('px-2')
    await expect.element(visibilityButton).not.toHaveClass('px-1')
})

test('gives refs to each of its parts', async () => {
    const field = createRef<HTMLDivElement>()
    const clearButton = createRef<HTMLButtonElement>()
    const copyButton = createRef<HTMLButtonElement>()
    const visibilityButton = createRef<HTMLButtonElement>()

    const screen = await render(
        <TextField
            aria-label='City'
            data-testid='field'
            defaultValue='Oslo'
            ref={field}
        >
            <FieldGroup>
                <Input />
                <TextFieldClearButton ref={clearButton} />
                <TextFieldCopyButton ref={copyButton} />
                <TextFieldVisibilityButton ref={visibilityButton} />
            </FieldGroup>
        </TextField>
    )

    expect(field.current).toBe(screen.getByTestId('field').element())
    expect(clearButton.current).toBe(screen.getByRole('button', { name: 'Clear' }).element())
    expect(copyButton.current).toBe(
        screen.getByRole('button', { name: 'Copy to clipboard' }).element()
    )
    expect(visibilityButton.current).toBe(screen.getByRole('button', { name: 'Hide' }).element())
})

test('focuses its control when its label is clicked', async () => {
    const screen = await render(<TextField>{children}</TextField>)

    await screen.getByText('City').click()

    await expect.element(screen.getByRole('textbox', { name: 'City' })).toHaveFocus()
})

describe.each([
    { Example: TextFieldWithReactHookForm, library: 'React Hook Form' },
    { Example: TextFieldWithTanStackForm, library: 'TanStack Form' },
    { Example: TextFieldWithConform, library: 'Conform' },
    { Example: TextFieldWithFormisch, library: 'Formisch' },
    { Example: TextFieldWithFormik, library: 'Formik' },
])('with $library', ({ Example }) => {
    test("marks it required, and shows no error before it's submitted", async () => {
        const screen = await render(<Example />)
        const control = screen.getByRole('textbox', { name: 'Package name' })

        await control.fill('my-package')
        await control.fill('')
        await userEvent.tab()

        await expect.element(screen.getByText('Enter a package name')).not.toBeInTheDocument()
        await expect.element(control).toBeRequired()
        await expect.element(control).not.toBeInvalid()
    })

    test("shows its error, focuses it and doesn't submit when a submit fails", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Package name' })

        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.element(screen.getByText('Enter a package name')).toBeVisible()
        await expect.element(control).toHaveAccessibleDescription('Enter a package name')
        await expect.element(control).toBeInvalid()
        await expect.element(control).toHaveFocus()
        expect(onSubmit).not.toHaveBeenCalled()
    })

    test('focuses it again when another submit fails', async () => {
        const screen = await render(<Example />)
        const control = screen.getByRole('textbox', { name: 'Package name' })
        await screen.getByRole('button', { name: 'Publish' }).click()
        await expect.element(control).toHaveFocus()

        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.element(control).toHaveFocus()
    })

    test("clears its error as soon as it's fixed, and shows it again once it's broken", async () => {
        const screen = await render(<Example />)
        const control = screen.getByRole('textbox', { name: 'Package name' })
        await screen.getByRole('button', { name: 'Publish' }).click()
        await expect.element(screen.getByText('Enter a package name')).toBeVisible()

        await control.fill('my-package')

        await expect.element(screen.getByText('Enter a package name')).not.toBeInTheDocument()
        await expect.element(control).not.toBeInvalid()

        await control.fill('')

        await expect.element(screen.getByText('Enter a package name')).toBeVisible()
    })

    test('submits its value', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Package name' })

        await control.fill('my-package')
        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.poll(() => onSubmit).toHaveBeenCalledExactlyOnceWith({ name: 'my-package' })
        await expect.element(screen.getByText('Enter a package name')).not.toBeInTheDocument()
    })

    test("submits its value once it's fixed after a failed submit", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Package name' })
        await screen.getByRole('button', { name: 'Publish' }).click()
        await expect.element(screen.getByText('Enter a package name')).toBeVisible()

        await control.fill('my-package')
        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.poll(() => onSubmit).toHaveBeenCalledExactlyOnceWith({ name: 'my-package' })
    })

    test('submits with Enter, as its button does', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Package name' })

        await control.click()
        await userEvent.keyboard('{Enter}')
        await expect.element(screen.getByText('Enter a package name')).toBeVisible()
        await expect.element(control).toHaveFocus()

        await control.fill('my-package')
        await userEvent.keyboard('{Enter}')

        await expect.poll(() => onSubmit).toHaveBeenCalledExactlyOnceWith({ name: 'my-package' })
    })
})
