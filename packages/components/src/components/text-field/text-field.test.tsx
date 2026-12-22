import { createRef } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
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
    await screen.getByRole('button', { name: 'Reset' }).click()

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

    await screen.getByRole('button', { name: 'Clear' }).click()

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
    await screen.getByRole('button', { name: 'Copy to clipboard' }).click()

    expect(writeText).toHaveBeenCalledExactlyOnceWith('Paris')
})

test('shows and hides a password', async () => {
    const screen = await render(<TextField type='password'>{children}</TextField>)

    await screen.getByRole('button', { name: 'Show' }).click()
    await expect.element(screen.getByLabelText('City')).toHaveAttribute('type', 'text')

    await screen.getByRole('button', { name: 'Hide' }).click()
    await expect.element(screen.getByLabelText('City')).toHaveAttribute('type', 'password')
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

test("gives each part's state to children and class names that are functions", async () => {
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

test("puts each part's `className` over its own", async () => {
    const screen = await render(
        <TextField
            aria-label='City'
            className='w-64'
            data-testid='field'
        >
            <TextFieldClearButton className='transition-none' />
            <TextFieldCopyButton className='px-2' />
            <TextFieldVisibilityButton className='px-2' />
        </TextField>
    )

    await expect.element(screen.getByTestId('field')).toHaveClass('w-64')
    await expect
        .element(screen.getByRole('button', { name: 'Clear' }))
        .toHaveClass('transition-none')
    await expect
        .element(screen.getByRole('button', { name: 'Copy to clipboard' }))
        .toHaveClass('px-2')
    await expect.element(screen.getByRole('button', { name: 'Hide' })).toHaveClass('px-2')
})

test('gives refs to each of its parts', async () => {
    const field = createRef<HTMLDivElement>()
    const clearButton = createRef<HTMLButtonElement>()
    const copyButton = createRef<HTMLButtonElement>()
    const visibilityButton = createRef<HTMLButtonElement>()

    await render(
        <TextField
            aria-label='City'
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

    expect(field.current?.tagName).toBe('DIV')
    expect(clearButton.current?.tagName).toBe('BUTTON')
    expect(copyButton.current?.tagName).toBe('BUTTON')
    expect(visibilityButton.current?.tagName).toBe('BUTTON')
})

test('focuses its control when its label is clicked', async () => {
    const screen = await render(<TextField>{children}</TextField>)

    await screen.getByText('City', { exact: true }).click()

    await expect.element(screen.getByRole('textbox', { name: 'City' })).toHaveFocus()
})

describe.each([
    { Example: TextFieldWithReactHookForm, library: 'React Hook Form' },
    { Example: TextFieldWithTanStackForm, library: 'TanStack Form' },
    { Example: TextFieldWithConform, library: 'Conform' },
    { Example: TextFieldWithFormisch, library: 'Formisch' },
    { Example: TextFieldWithFormik, library: 'Formik' },
])('with $library', ({ Example }) => {
    beforeEach(() => {
        vi.spyOn(console, 'error')
        vi.spyOn(console, 'warn')
    })

    afterEach(() => {
        expect(console.error).not.toHaveBeenCalled()
        expect(console.warn).not.toHaveBeenCalled()
    })

    test("marks it required, and shows no error before it's submitted", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Package name' })

        await control.fill('paperkite')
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
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Package name' })
        await screen.getByRole('button', { name: 'Publish' }).click()
        await expect.element(control).toHaveFocus()

        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.element(control).toHaveFocus()
    })

    test("clears its error as soon as it's fixed, and shows it again once it's broken", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Package name' })
        await screen.getByRole('button', { name: 'Publish' }).click()
        await expect.element(screen.getByText('Enter a package name')).toBeVisible()

        await control.fill('paperkite')

        await expect.element(screen.getByText('Enter a package name')).not.toBeInTheDocument()
        await expect.element(control).not.toBeInvalid()

        await control.fill('')

        await expect.element(screen.getByText('Enter a package name')).toBeVisible()
    })

    test('submits its value', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Package name' })

        await control.fill('paperkite')
        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.poll(() => onSubmit).toHaveBeenCalledExactlyOnceWith({ name: 'paperkite' })
        await expect.element(screen.getByText('Enter a package name')).not.toBeInTheDocument()
    })

    test("submits its value once it's fixed after a failed submit", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Package name' })
        await screen.getByRole('button', { name: 'Publish' }).click()
        await expect.element(screen.getByText('Enter a package name')).toBeVisible()

        await control.fill('paperkite')
        await screen.getByRole('button', { name: 'Publish' }).click()

        await expect.poll(() => onSubmit).toHaveBeenCalledExactlyOnceWith({ name: 'paperkite' })
    })

    test('submits with Enter, as its button does', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Package name' })

        await control.click()
        await userEvent.keyboard('{Enter}')
        await expect.element(screen.getByText('Enter a package name')).toBeVisible()
        await expect.element(control).toHaveFocus()

        await control.fill('paperkite')
        await userEvent.keyboard('{Enter}')

        await expect.poll(() => onSubmit).toHaveBeenCalledExactlyOnceWith({ name: 'paperkite' })
    })
})
