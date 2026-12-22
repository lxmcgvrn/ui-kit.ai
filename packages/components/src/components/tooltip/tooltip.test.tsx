import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import type { TooltipTriggerProps } from './tooltip'

import { ComboBox } from '../combo-box/combo-box'
import { Label } from '../label/label'
import { SearchField } from '../search-field/search-field'
import { Select } from '../select/select'
import { TextField } from '../text-field/text-field'
import { Tooltip, TooltipInfoButton, TooltipTrigger } from './tooltip'

const tooltip = (props?: Partial<TooltipTriggerProps>) => (
    <TooltipTrigger {...props}>
        <TooltipInfoButton />
        <Tooltip>Only you can see this</Tooltip>
    </TooltipTrigger>
)

test('describes its info button', async () => {
    const screen = await render(tooltip({ isOpen: true }))

    await expect
        .element(screen.getByRole('button', { name: 'More information' }))
        .toHaveAccessibleDescription('Only you can see this')
})

test('shows while its trigger has keyboard focus, until Escape', async () => {
    const screen = await render(tooltip())

    await userEvent.tab()
    await expect.element(screen.getByRole('tooltip')).toBeVisible()

    await userEvent.keyboard('{Escape}')
    await expect.element(screen.getByRole('tooltip')).not.toBeInTheDocument()
})

test("stays closed when it's disabled", async () => {
    const screen = await render(tooltip({ isDisabled: true }))

    await userEvent.tab()

    await expect.element(screen.getByRole('button')).toHaveFocus()
    await expect.element(screen.getByRole('tooltip')).not.toBeInTheDocument()
})

test('shows while its trigger is hovered', async () => {
    const screen = await render(
        <>
            <span>License</span>
            {tooltip()}
        </>
    )

    // React Aria ignores a hover until the mouse has moved.
    await screen.getByText('License').hover()
    await expect.element(screen.getByRole('tooltip')).not.toBeInTheDocument()
    await screen.getByRole('button').hover()
    await expect.element(screen.getByRole('tooltip')).toHaveTextContent('Only you can see this')

    await screen.getByRole('button').unhover()
    await expect.element(screen.getByRole('tooltip')).not.toBeInTheDocument()
})

test.each([
    { Field: ComboBox, name: 'ComboBox' },
    { Field: SearchField, name: 'SearchField' },
    { Field: Select, name: 'Select' },
    { Field: TextField, name: 'TextField' },
])('can be focused in the label of a $name, even when the field is disabled', async ({ Field }) => {
    const screen = await render(
        <Field isDisabled>
            <Label>License {tooltip()}</Label>
        </Field>
    )

    await userEvent.tab()

    await expect.element(screen.getByRole('button', { name: 'More information' })).toHaveFocus()
})

test('names its info button, unless given an `aria-label`', async () => {
    const screen = await render(<TooltipInfoButton />)
    await expect.element(screen.getByRole('button')).toHaveAccessibleName('More information')

    await screen.rerender(<TooltipInfoButton aria-label='About licenses' />)
    await expect.element(screen.getByRole('button')).toHaveAccessibleName('About licenses')
})

test("gives each part's render props to `className`", async () => {
    const screen = await render(
        <TooltipTrigger isOpen>
            <TooltipInfoButton
                className={({ isDisabled }) => (isDisabled ? 'on' : 'off')}
                isDisabled
            />
            <Tooltip
                className={({ placement }) => `on-${placement}`}
                placement='bottom'
            >
                Only you can see this
            </Tooltip>
        </TooltipTrigger>
    )

    await expect.element(screen.getByRole('button')).toHaveClass('on')
    await expect.element(screen.getByRole('tooltip')).toHaveClass('on-bottom')
})

test("allows overriding each part's styles with `className`", async () => {
    const parts = (className: Record<string, string> = {}) => (
        <TooltipTrigger isOpen>
            <TooltipInfoButton className={className.button} />
            <Tooltip className={className.tooltip}>Only you can see this</Tooltip>
        </TooltipTrigger>
    )
    const screen = await render(parts())
    const button = screen.getByRole('button')
    const tooltip = screen.getByRole('tooltip')
    await expect.element(button).toHaveClass('px-1')
    await expect.element(tooltip).toHaveClass('px-2')

    await screen.rerender(parts({ button: 'px-2', tooltip: 'px-4' }))

    await expect.element(button).toHaveClass('px-2')
    await expect.element(button).not.toHaveClass('px-1')
    await expect.element(tooltip).toHaveClass('px-4')
    await expect.element(tooltip).not.toHaveClass('px-2')
})

test('gives refs to each of its parts', async () => {
    const button = createRef<HTMLButtonElement>()
    const tooltip = createRef<HTMLDivElement>()

    const screen = await render(
        <TooltipTrigger isOpen>
            <TooltipInfoButton ref={button} />
            <Tooltip ref={tooltip}>Only you can see this</Tooltip>
        </TooltipTrigger>
    )

    expect(button.current).toBe(screen.getByRole('button').element())
    expect(tooltip.current).toBe(screen.getByRole('tooltip').element())
})
