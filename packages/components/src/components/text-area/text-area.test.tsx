import { createRef } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Label } from '../label/label'
import { TextField } from '../text-field/text-field'
import TextAreaWithConform from './examples/with-conform'
import TextAreaWithFormik from './examples/with-formik'
import TextAreaWithFormisch from './examples/with-formisch'
import TextAreaWithReactHookForm from './examples/with-react-hook-form'
import TextAreaWithTanStackForm from './examples/with-tanstack-form'
import { TextArea } from './text-area'

test('takes its name and value from its field, and reports what is typed', async () => {
    const onChange = vi.fn()
    const screen = await render(
        <TextField
            defaultValue='Fixes'
            onChange={onChange}
        >
            <Label>Notes</Label>
            <TextArea />
        </TextField>
    )
    const textArea = screen.getByRole('textbox', { name: 'Notes' })
    await expect.element(textArea).toHaveValue('Fixes')

    await textArea.fill('Fixes\nit')

    await expect.element(textArea).toHaveValue('Fixes\nit')
    expect(onChange).toHaveBeenLastCalledWith('Fixes\nit')
})

test("can't be typed in when its field is disabled", async () => {
    const screen = await render(
        <TextField
            aria-label='Notes'
            isDisabled
        >
            <TextArea />
        </TextField>
    )

    await expect.element(screen.getByRole('textbox')).toBeDisabled()
})

test('gives its render props to `className`', async () => {
    const screen = await render(
        <TextArea
            aria-label='Notes'
            className={({ isFocused }) => (isFocused ? 'on' : 'off')}
        />
    )
    await expect.element(screen.getByRole('textbox')).toHaveClass('off')

    await userEvent.tab()

    await expect.element(screen.getByRole('textbox')).toHaveClass('on')
})

test('allows overriding its styles with `className`', async () => {
    const screen = await render(<TextArea aria-label='Notes' />)
    const textArea = screen.getByRole('textbox')
    await expect.element(textArea).toHaveClass('min-h-24')

    await screen.rerender(
        <TextArea
            aria-label='Notes'
            className='min-h-48'
        />
    )

    await expect.element(textArea).toHaveClass('min-h-48')
    await expect.element(textArea).not.toHaveClass('min-h-24')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLTextAreaElement>()

    await render(
        <TextArea
            aria-label='Notes'
            ref={ref}
        />
    )

    expect(ref.current?.tagName).toBe('TEXTAREA')
})

test('focuses its control when its label is clicked', async () => {
    const screen = await render(
        <TextField>
            <Label>Name</Label>
            <TextArea />
        </TextField>
    )

    await screen.getByText('Name', { exact: true }).click()

    await expect.element(screen.getByRole('textbox', { name: 'Name' })).toHaveFocus()
})

describe.each([
    { Example: TextAreaWithReactHookForm, library: 'React Hook Form' },
    { Example: TextAreaWithTanStackForm, library: 'TanStack Form' },
    { Example: TextAreaWithConform, library: 'Conform' },
    { Example: TextAreaWithFormisch, library: 'Formisch' },
    { Example: TextAreaWithFormik, library: 'Formik' },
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
        const control = screen.getByRole('textbox', { name: 'Release notes' })

        await control.fill('Fixes the build.')
        await control.fill('')
        await userEvent.tab()

        await expect.element(screen.getByText('Write the release notes')).not.toBeInTheDocument()
        await expect.element(control).toBeRequired()
        await expect.element(control).not.toBeInvalid()
    })

    test("shows its error, focuses it and doesn't submit when a submit fails", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Release notes' })

        await screen.getByRole('button', { name: 'Release' }).click()

        await expect.element(screen.getByText('Write the release notes')).toBeVisible()
        await expect.element(control).toHaveAccessibleDescription('Write the release notes')
        await expect.element(control).toBeInvalid()
        await expect.element(control).toHaveFocus()
        expect(onSubmit).not.toHaveBeenCalled()
    })

    test('focuses it again when another submit fails', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Release notes' })
        await screen.getByRole('button', { name: 'Release' }).click()
        await expect.element(control).toHaveFocus()

        await screen.getByRole('button', { name: 'Release' }).click()

        await expect.element(control).toHaveFocus()
    })

    test("clears its error as soon as it's fixed, and shows it again once it's broken", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Release notes' })
        await screen.getByRole('button', { name: 'Release' }).click()
        await expect.element(screen.getByText('Write the release notes')).toBeVisible()

        await control.fill('Fixes the build.')

        await expect.element(screen.getByText('Write the release notes')).not.toBeInTheDocument()
        await expect.element(control).not.toBeInvalid()

        await control.fill('')

        await expect.element(screen.getByText('Write the release notes')).toBeVisible()
    })

    test('submits its value', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Release notes' })

        await control.fill('Fixes the build.')
        await screen.getByRole('button', { name: 'Release' }).click()

        await expect
            .poll(() => onSubmit)
            .toHaveBeenCalledExactlyOnceWith({ notes: 'Fixes the build.' })
        await expect.element(screen.getByText('Write the release notes')).not.toBeInTheDocument()
    })

    test("submits its value once it's fixed after a failed submit", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('textbox', { name: 'Release notes' })
        await screen.getByRole('button', { name: 'Release' }).click()
        await expect.element(screen.getByText('Write the release notes')).toBeVisible()

        await control.fill('Fixes the build.')
        await screen.getByRole('button', { name: 'Release' }).click()

        await expect
            .poll(() => onSubmit)
            .toHaveBeenCalledExactlyOnceWith({ notes: 'Fixes the build.' })
    })
})
