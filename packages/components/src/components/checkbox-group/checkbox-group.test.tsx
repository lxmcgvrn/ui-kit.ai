import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { CheckboxButton, CheckboxField } from '../checkbox-field/checkbox-field'
import { Description } from '../description/description'
import { FieldError } from '../field-error/field-error'
import { Label } from '../label/label'
import { CheckboxGroup } from './checkbox-group'
import CheckboxGroupWithConform from './examples/with-conform'
import CheckboxGroupWithFormik from './examples/with-formik'
import CheckboxGroupWithFormisch from './examples/with-formisch'
import CheckboxGroupWithReactHookForm from './examples/with-react-hook-form'
import CheckboxGroupWithTanStackForm from './examples/with-tanstack-form'

const children = (
    <>
        <Label>Events</Label>
        <CheckboxField value='push'>
            <CheckboxButton>Push</CheckboxButton>
        </CheckboxField>
        <CheckboxField value='tag'>
            <CheckboxButton>Tag</CheckboxButton>
        </CheckboxField>
    </>
)

test('is named by its label, and reports every value that is on', async () => {
    const onChange = vi.fn()
    const screen = await render(
        <CheckboxGroup
            defaultValue={['push']}
            onChange={onChange}
        >
            {children}
        </CheckboxGroup>
    )
    const group = screen.getByRole('group', { name: 'Events' })
    await expect.element(group.getByRole('checkbox', { name: 'Push' })).toBeChecked()

    await screen.getByText('Tag').click()
    expect(onChange).toHaveBeenLastCalledWith(['push', 'tag'])

    await screen.getByText('Push').click()
    expect(onChange).toHaveBeenLastCalledWith(['tag'])
})

test('shows a new `value`', async () => {
    const screen = await render(<CheckboxGroup value={['push']}>{children}</CheckboxGroup>)

    await screen.rerender(<CheckboxGroup value={['tag']}>{children}</CheckboxGroup>)

    await expect.element(screen.getByRole('checkbox', { name: 'Push' })).not.toBeChecked()
    await expect.element(screen.getByRole('checkbox', { name: 'Tag' })).toBeChecked()
})

test.each([{ isDisabled: true }, { isReadOnly: true }])(
    "can't be changed with %o",
    async (props) => {
        const onChange = vi.fn()
        const screen = await render(
            <CheckboxGroup
                {...props}
                defaultValue={['push']}
                onChange={onChange}
            >
                {children}
            </CheckboxGroup>
        )

        await screen.getByText('Push').click({ force: true })
        await screen.getByText('Tag').click({ force: true })

        await expect.element(screen.getByRole('checkbox', { name: 'Push' })).toBeChecked()
        await expect.element(screen.getByRole('checkbox', { name: 'Tag' })).not.toBeChecked()
        expect(onChange).not.toHaveBeenCalled()
    }
)

test('is described by its description and its error', async () => {
    const screen = await render(
        <CheckboxGroup isInvalid>
            {children}
            <Description>When to run</Description>
            <FieldError>Pick an event</FieldError>
        </CheckboxGroup>
    )

    await expect
        .element(screen.getByRole('group'))
        .toHaveAccessibleDescription('When to run Pick an event')
})

test('gives its render props to `className` and `children`', async () => {
    const screen = await render(
        <CheckboxGroup
            aria-label='Events'
            className={({ isDisabled }) => (isDisabled ? 'on' : 'off')}
            isDisabled
        >
            {({ isDisabled }) => (isDisabled ? 'Disabled' : 'Enabled')}
        </CheckboxGroup>
    )

    await expect.element(screen.getByRole('group')).toHaveTextContent('Disabled')
    await expect.element(screen.getByRole('group')).toHaveClass('on')
})

test('adds its `className`', async () => {
    const screen = await render(
        <CheckboxGroup
            aria-label='Events'
            className='w-64'
        />
    )

    await expect.element(screen.getByRole('group')).toHaveClass('w-64')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    const screen = await render(
        <CheckboxGroup
            aria-label='Events'
            ref={ref}
        />
    )

    expect(ref.current).toBe(screen.getByRole('group').element())
})

describe.each([
    { Example: CheckboxGroupWithReactHookForm, library: 'React Hook Form' },
    { Example: CheckboxGroupWithTanStackForm, library: 'TanStack Form' },
    { Example: CheckboxGroupWithConform, library: 'Conform' },
    { Example: CheckboxGroupWithFormisch, library: 'Formisch' },
    { Example: CheckboxGroupWithFormik, library: 'Formik' },
])('with $library', ({ Example }) => {
    test("marks it required, and shows no error before it's submitted", async () => {
        const screen = await render(<Example />)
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
        const screen = await render(<Example />)
        const control = screen.getByRole('checkbox', { name: 'Releases' })
        await screen.getByRole('button', { name: 'Save' }).click()
        await expect.element(control).toHaveFocus()

        await screen.getByRole('button', { name: 'Save' }).click()

        await expect.element(control).toHaveFocus()
    })

    test("clears its error as soon as it's fixed, and shows it again once it's broken", async () => {
        const screen = await render(<Example />)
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
