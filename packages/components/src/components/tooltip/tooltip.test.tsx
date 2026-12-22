import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import type { TooltipTriggerProps } from './tooltip'

import { Tooltip, TooltipInfoButton, TooltipTrigger } from './tooltip'

const tooltip = (props?: Partial<TooltipTriggerProps>) => (
    <TooltipTrigger {...props}>
        <TooltipInfoButton />
        <Tooltip>Only you can see this</Tooltip>
    </TooltipTrigger>
)

test('describes its info button', async () => {
    const screen = await render(tooltip({ defaultOpen: true }))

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

test('stays closed when its trigger is disabled', async () => {
    const screen = await render(tooltip({ isDisabled: true }))

    await userEvent.tab()

    await expect.element(screen.getByRole('button')).toHaveFocus()
    await expect.element(screen.getByRole('tooltip')).not.toBeInTheDocument()
})

test('shows while its trigger is hovered', async () => {
    const screen = await render(
        <>
            <p>License</p>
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

test('names its info button, unless given an `aria-label`', async () => {
    const screen = await render(<TooltipInfoButton />)
    await expect.element(screen.getByRole('button')).toHaveAccessibleName('More information')

    await screen.rerender(<TooltipInfoButton aria-label='About licenses' />)
    await expect.element(screen.getByRole('button')).toHaveAccessibleName('About licenses')
})

test("gives each part's state to a `className` that is a function", async () => {
    const screen = await render(
        <TooltipTrigger defaultOpen>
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

test("puts each part's `className` over its own", async () => {
    const screen = await render(
        <TooltipTrigger defaultOpen>
            <TooltipInfoButton className='px-2' />
            <Tooltip className='px-4'>Only you can see this</Tooltip>
        </TooltipTrigger>
    )

    await expect.element(screen.getByRole('button')).toHaveClass('px-2')
    await expect.element(screen.getByRole('tooltip')).toHaveClass('px-4')
})

test('gives refs to each of its parts', async () => {
    const button = createRef<HTMLButtonElement>()
    const tooltip = createRef<HTMLDivElement>()

    await render(
        <TooltipTrigger defaultOpen>
            <TooltipInfoButton ref={button} />
            <Tooltip ref={tooltip}>Only you can see this</Tooltip>
        </TooltipTrigger>
    )

    expect(button.current?.tagName).toBe('BUTTON')
    expect(tooltip.current?.tagName).toBe('DIV')
})
