import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { CheckboxGroup } from '../checkbox-group/checkbox-group'
import { Description } from '../description/description'
import { FieldError } from '../field-error/field-error'
import { CheckboxButton, CheckboxField } from './checkbox-field'
import CheckboxFieldWithConform from './examples/with-conform'
import CheckboxFieldWithFormik from './examples/with-formik'
import CheckboxFieldWithFormisch from './examples/with-formisch'
import CheckboxFieldWithReactHookForm from './examples/with-react-hook-form'
import CheckboxFieldWithTanStackForm from './examples/with-tanstack-form'

test('turns on and off when its label is clicked', async () => {
    const onChange = vi.fn()
    const screen = await render(
        <CheckboxField onChange={onChange}>
            <CheckboxButton>Newsletter</CheckboxButton>
        </CheckboxField>
    )
    const checkbox = screen.getByRole('checkbox', { name: 'Newsletter' })
    const label = screen.getByText('Newsletter')

    await label.click()
    await expect.element(checkbox).toBeChecked()

    await label.click()
    await expect.element(checkbox).not.toBeChecked()
    expect(onChange.mock.calls).toEqual([[true], [false]])
})

test('shows a new `isSelected`', async () => {
    const children = <CheckboxButton>Newsletter</CheckboxButton>
    const screen = await render(<CheckboxField isSelected={false}>{children}</CheckboxField>)

    await screen.rerender(<CheckboxField isSelected>{children}</CheckboxField>)

    await expect.element(screen.getByRole('checkbox')).toBeChecked()
})

test.each([{ isDisabled: true }, { isReadOnly: true }])(
    "can't be turned on with %o",
    async (props) => {
        const onChange = vi.fn()
        const screen = await render(
            <CheckboxField
                {...props}
                onChange={onChange}
            >
                <CheckboxButton>Newsletter</CheckboxButton>
            </CheckboxField>
        )

        await screen.getByText('Newsletter').click({ force: true })

        await expect.element(screen.getByRole('checkbox')).not.toBeChecked()
        expect(onChange).not.toHaveBeenCalled()
    }
)

test('is neither on nor off when indeterminate', async () => {
    const screen = await render(
        <CheckboxField isIndeterminate>
            <CheckboxButton>Newsletter</CheckboxButton>
        </CheckboxField>
    )

    await expect.element(screen.getByRole('checkbox')).toBePartiallyChecked()
})

test("is described by its description, which isn't part of its name", async () => {
    const screen = await render(
        <CheckboxField>
            <CheckboxButton>Newsletter</CheckboxButton>
            <Description>Once a month</Description>
        </CheckboxField>
    )

    const checkbox = screen.getByRole('checkbox', { name: 'Newsletter' })

    await expect.element(checkbox).toHaveAccessibleDescription('Once a month')
})

test('shows its error until it is turned on', async () => {
    const onSubmit = vi.fn((event: React.SubmitEvent) => {
        event.preventDefault()
    })
    const screen = await render(
        <form onSubmit={onSubmit}>
            <CheckboxField isRequired>
                <CheckboxButton>Accept the terms</CheckboxButton>
                <FieldError>Accept the terms to continue</FieldError>
            </CheckboxField>
            <Button type='submit'>Submit</Button>
        </form>
    )
    const error = screen.getByText('Accept the terms to continue')
    const checkbox = screen.getByRole('checkbox')
    await expect.element(error).not.toBeInTheDocument()

    await screen.getByRole('button', { name: 'Submit' }).click()
    await expect.element(error).toBeVisible()
    await expect.element(checkbox).toHaveAccessibleDescription('Accept the terms to continue')
    expect(onSubmit).not.toHaveBeenCalled()

    await screen.getByText('Accept the terms').click()
    await expect.element(error).not.toBeInTheDocument()

    await screen.getByRole('button', { name: 'Submit' }).click()
    expect(onSubmit).toHaveBeenCalledOnce()
})

test('adds its `value` to its form only when on, and goes back to `defaultSelected` on reset', async () => {
    const screen = await render(
        <form aria-label='Emails'>
            <CheckboxField
                defaultSelected
                name='emails'
                value='newsletter'
            >
                <CheckboxButton>Newsletter</CheckboxButton>
            </CheckboxField>
            <Button type='reset'>Reset</Button>
        </form>
    )
    const form = screen.getByRole('form')
    await expect.element(form).toHaveFormValues({ emails: true })
    const readEmails = () => new FormData(form.element() as HTMLFormElement).getAll('emails')
    expect(readEmails()).toEqual(['newsletter'])

    await screen.getByText('Newsletter').click()
    await expect.poll(readEmails).toEqual([])

    await screen.getByRole('button', { name: 'Reset' }).click()
    await expect.poll(readEmails).toEqual(['newsletter'])
})

test('adds its `value` to its group, and keeps its own description', async () => {
    const onChange = vi.fn()
    const screen = await render(
        <CheckboxGroup
            aria-label='Emails'
            defaultValue={['newsletter']}
            onChange={onChange}
        >
            <CheckboxField value='newsletter'>
                <CheckboxButton>Newsletter</CheckboxButton>
                <Description>Once a month</Description>
            </CheckboxField>
            <CheckboxField value='offers'>
                <CheckboxButton>Offers</CheckboxButton>
                <Description>Once a week</Description>
            </CheckboxField>
        </CheckboxGroup>
    )
    const newsletter = screen.getByRole('checkbox', { name: 'Newsletter' })
    const offers = screen.getByRole('checkbox', { name: 'Offers' })
    await expect.element(newsletter).toBeChecked()
    await expect.element(newsletter).toHaveAccessibleDescription('Once a month')
    await expect.element(offers).toHaveAccessibleDescription('Once a week')

    await screen.getByText('Offers').click()

    await expect.element(offers).toBeChecked()
    expect(onChange).toHaveBeenCalledExactlyOnceWith(['newsletter', 'offers'])
})

test('gives its render props to `className` and `children`', async () => {
    const screen = await render(
        <CheckboxField
            className={({ isSelected }) => (isSelected ? 'on' : 'off')}
            data-testid='field'
        >
            <CheckboxButton className={({ isSelected }) => (isSelected ? 'on' : 'off')}>
                {({ isSelected }) => (isSelected ? 'Subscribed' : 'Subscribe')}
            </CheckboxButton>
        </CheckboxField>
    )

    await screen.getByText('Subscribe').click()

    await expect.element(screen.getByText('Subscribed')).toHaveClass('on')
    await expect.element(screen.getByTestId('field')).toHaveClass('on')
})

test("allows overriding each part's styles with `className`", async () => {
    const parts = (className: Record<string, string> = {}) => (
        <CheckboxField
            className={className.field}
            data-testid='field'
        >
            <CheckboxButton className={className.button}>Newsletter</CheckboxButton>
        </CheckboxField>
    )
    const screen = await render(parts())
    const field = screen.getByTestId('field')
    const button = screen.getByText('Newsletter')
    await expect.element(field).toHaveClass('flex-col')
    await expect.element(button).toHaveClass('gap-3')

    await screen.rerender(parts({ button: 'gap-1', field: 'flex-row' }))

    await expect.element(field).toHaveClass('flex-row')
    await expect.element(field).not.toHaveClass('flex-col')
    await expect.element(button).toHaveClass('gap-1')
    await expect.element(button).not.toHaveClass('gap-3')
})

test('gives refs to each of its parts', async () => {
    const field = createRef<HTMLDivElement>()
    const button = createRef<HTMLLabelElement>()
    const input = createRef<HTMLInputElement>()

    const screen = await render(
        <CheckboxField
            data-testid='field'
            inputRef={input}
            ref={field}
        >
            <CheckboxButton ref={button}>Newsletter</CheckboxButton>
        </CheckboxField>
    )

    expect(field.current).toBe(screen.getByTestId('field').element())
    expect(button.current).toBe(screen.getByText('Newsletter').element())
    expect(input.current).toBe(screen.getByRole('checkbox').element())
})

test('focuses its control when its label is clicked', async () => {
    const screen = await render(
        <CheckboxField>
            <CheckboxButton>Name</CheckboxButton>
        </CheckboxField>
    )

    await screen.getByText('Name').click()

    await expect.element(screen.getByRole('checkbox', { name: 'Name' })).toHaveFocus()
})

describe.each([
    { Example: CheckboxFieldWithReactHookForm, library: 'React Hook Form' },
    { Example: CheckboxFieldWithTanStackForm, library: 'TanStack Form' },
    { Example: CheckboxFieldWithConform, library: 'Conform' },
    { Example: CheckboxFieldWithFormisch, library: 'Formisch' },
    { Example: CheckboxFieldWithFormik, library: 'Formik' },
])('with $library', ({ Example }) => {
    test("marks it required, and shows no error before it's submitted", async () => {
        const screen = await render(<Example />)
        const control = screen.getByRole('checkbox', { name: 'I agree to the code of conduct' })

        await screen.getByText('I agree to the code of conduct').click()
        await screen.getByText('I agree to the code of conduct').click()
        await userEvent.tab()

        await expect
            .element(screen.getByText('Agree to the code of conduct to join'))
            .not.toBeInTheDocument()
        await expect.element(control).toBeRequired()
        await expect.element(control).not.toBeInvalid()
    })

    test("shows its error, focuses it and doesn't submit when a submit fails", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        const control = screen.getByRole('checkbox', { name: 'I agree to the code of conduct' })

        await screen.getByRole('button', { name: 'Join' }).click()

        await expect.element(screen.getByText('Agree to the code of conduct to join')).toBeVisible()
        await expect
            .element(control)
            .toHaveAccessibleDescription('Agree to the code of conduct to join')
        await expect.element(control).toBeInvalid()
        await expect.element(control).toHaveFocus()
        expect(onSubmit).not.toHaveBeenCalled()
    })

    test('focuses it again when another submit fails', async () => {
        const screen = await render(<Example />)
        const control = screen.getByRole('checkbox', { name: 'I agree to the code of conduct' })
        await screen.getByRole('button', { name: 'Join' }).click()
        await expect.element(control).toHaveFocus()

        await screen.getByRole('button', { name: 'Join' }).click()

        await expect.element(control).toHaveFocus()
    })

    test("clears its error as soon as it's fixed, and shows it again once it's broken", async () => {
        const screen = await render(<Example />)
        const control = screen.getByRole('checkbox', { name: 'I agree to the code of conduct' })
        await screen.getByRole('button', { name: 'Join' }).click()
        await expect.element(screen.getByText('Agree to the code of conduct to join')).toBeVisible()

        await screen.getByText('I agree to the code of conduct').click()

        await expect
            .element(screen.getByText('Agree to the code of conduct to join'))
            .not.toBeInTheDocument()
        await expect.element(control).not.toBeInvalid()

        await screen.getByText('I agree to the code of conduct').click()

        await expect.element(screen.getByText('Agree to the code of conduct to join')).toBeVisible()
    })

    test('submits its value', async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)

        await screen.getByText('I agree to the code of conduct').click()
        await screen.getByRole('button', { name: 'Join' }).click()

        await expect.poll(() => onSubmit).toHaveBeenCalledExactlyOnceWith({ agreed: true })
        await expect
            .element(screen.getByText('Agree to the code of conduct to join'))
            .not.toBeInTheDocument()
    })

    test("submits its value once it's fixed after a failed submit", async () => {
        const onSubmit = vi.fn()
        const screen = await render(<Example onSubmit={onSubmit} />)
        await screen.getByRole('button', { name: 'Join' }).click()
        await expect.element(screen.getByText('Agree to the code of conduct to join')).toBeVisible()

        await screen.getByText('I agree to the code of conduct').click()
        await screen.getByRole('button', { name: 'Join' }).click()

        await expect.poll(() => onSubmit).toHaveBeenCalledExactlyOnceWith({ agreed: true })
    })
})
