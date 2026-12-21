import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { CheckboxGroup } from '../checkbox-group/checkbox-group'
import { Description } from '../description/description'
import { FieldError } from '../field-error/field-error'
import { CheckboxButton, CheckboxField } from './checkbox-field'
import CheckboxFieldWithReactHookForm from './examples/with-react-hook-form'

test('turns on and off when its label is clicked', async () => {
    const onChange = vi.fn()
    const screen = await render(
        <CheckboxField onChange={onChange}>
            <CheckboxButton>Newsletter</CheckboxButton>
        </CheckboxField>
    )
    const checkbox = screen.getByRole('checkbox', { name: 'Newsletter' })
    const label = screen.getByText('Newsletter')

    await userEvent.click(label)
    await expect.element(checkbox).toBeChecked()

    await userEvent.click(label)
    await expect.element(checkbox).not.toBeChecked()
    expect(onChange.mock.calls).toEqual([[true], [false]])
})

test('shows a new `isSelected`', async () => {
    const children = <CheckboxButton>Newsletter</CheckboxButton>
    const screen = await render(<CheckboxField isSelected={false}>{children}</CheckboxField>)

    await screen.rerender(<CheckboxField isSelected>{children}</CheckboxField>)

    await expect.element(screen.getByRole('checkbox')).toBeChecked()
})

test("can't be turned on when disabled", async () => {
    const onChange = vi.fn()
    const screen = await render(
        <CheckboxField
            isDisabled
            onChange={onChange}
        >
            <CheckboxButton>Newsletter</CheckboxButton>
        </CheckboxField>
    )

    await userEvent.click(screen.getByText('Newsletter'), { force: true })

    await expect.element(screen.getByRole('checkbox')).toBeDisabled()
    await expect.element(screen.getByRole('checkbox')).not.toBeChecked()
    expect(onChange).not.toHaveBeenCalled()
})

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

    const checkbox = screen.getByRole('checkbox', { exact: true, name: 'Newsletter' })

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

    await userEvent.click(screen.getByRole('button'))
    await expect.element(error).toBeVisible()
    await expect.element(checkbox).toHaveAccessibleDescription('Accept the terms to continue')
    expect(onSubmit).not.toHaveBeenCalled()

    await userEvent.click(screen.getByText('Accept the terms', { exact: true }))
    await expect.element(error).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button'))
    expect(onSubmit).toHaveBeenCalledOnce()
})

test('adds its `value` to its form only when on, and goes back to `defaultSelected` on reset', async () => {
    const screen = await render(
        <form data-testid='form'>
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
    const form = screen.getByTestId('form')
    await expect.element(form).toHaveFormValues({ emails: true })
    const readEmails = () => new FormData(form.element() as HTMLFormElement).getAll('emails')
    expect(readEmails()).toEqual(['newsletter'])

    await userEvent.click(screen.getByText('Newsletter'))
    await expect.poll(readEmails).toEqual([])

    await userEvent.click(screen.getByRole('button'))
    await expect.poll(readEmails).toEqual(['newsletter'])
})

test('gives its state to children and class names that are functions', async () => {
    const screen = await render(
        <CheckboxField className={({ isSelected }) => (isSelected ? 'field-on' : 'field-off')}>
            <CheckboxButton className={({ isSelected }) => (isSelected ? 'on' : 'off')}>
                {({ isSelected }) => (isSelected ? 'Subscribed' : 'Subscribe')}
            </CheckboxButton>
        </CheckboxField>
    )

    await userEvent.click(screen.getByText('Subscribe'))

    const button = screen.getByText('Subscribed')
    await expect.element(button).toHaveClass('on')
    expect(button.element().parentElement).toHaveClass('field-on')
})

test('gives refs to the field, its button and its input', async () => {
    const field = createRef<HTMLDivElement>()
    const button = createRef<HTMLLabelElement>()
    const input = createRef<HTMLInputElement>()

    await render(
        <CheckboxField
            inputRef={input}
            ref={field}
        >
            <CheckboxButton ref={button}>Newsletter</CheckboxButton>
        </CheckboxField>
    )

    expect(field.current?.tagName).toBe('DIV')
    expect(button.current?.tagName).toBe('LABEL')
    expect(input.current?.type).toBe('checkbox')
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

    await userEvent.click(screen.getByText('Offers'))

    await expect.element(offers).toBeChecked()
    expect(onChange).toHaveBeenCalledExactlyOnceWith(['newsletter', 'offers'])
})

test('with React Hook Form, focuses its checkbox and shows its error when a submit fails', async () => {
    const screen = await render(<CheckboxFieldWithReactHookForm />)

    await screen.getByRole('button', { name: 'Join' }).click()

    await expect.element(screen.getByText('Agree to the code of conduct to join')).toBeVisible()
    await expect
        .element(screen.getByRole('checkbox', { name: 'I agree to the code of conduct' }))
        .toHaveFocus()
})

test("with React Hook Form, clears its error once it's checked", async () => {
    const screen = await render(<CheckboxFieldWithReactHookForm />)
    await screen.getByRole('button', { name: 'Join' }).click()
    await expect.element(screen.getByText('Agree to the code of conduct to join')).toBeVisible()

    await screen.getByText('I agree to the code of conduct').click()

    await expect
        .element(screen.getByText('Agree to the code of conduct to join'))
        .not.toBeInTheDocument()
})
