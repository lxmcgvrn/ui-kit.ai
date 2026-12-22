import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import type { PopoverProps } from './popover'

import { Button } from '../button/button'
import { DialogTrigger } from '../dialog/dialog'
import { Popover, PopoverDialog } from './popover'

const popover = (props?: Partial<PopoverProps>) => (
    <>
        <p>The page behind</p>
        <DialogTrigger>
            <Button>Details</Button>
            <Popover
                data-testid='popover'
                {...props}
            >
                <PopoverDialog aria-label='Release'>Fixes the build.</PopoverDialog>
            </Popover>
        </DialogTrigger>
    </>
)

test('opens from its trigger, and closes with Escape, giving focus back', async () => {
    const screen = await render(popover())
    await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument()

    await screen.getByRole('button', { name: 'Details' }).click()
    await expect
        .element(screen.getByRole('dialog', { name: 'Release' }))
        .toHaveTextContent('Fixes the build.')

    await userEvent.keyboard('{Escape}')
    await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument()
    await expect.element(screen.getByRole('button', { name: 'Details' })).toHaveFocus()
})

test('closes when pressed outside', async () => {
    const screen = await render(popover())
    await screen.getByRole('button', { name: 'Details' }).click()
    await expect.element(screen.getByRole('dialog')).toBeVisible()

    await screen.getByText('The page behind').click({ force: true })

    await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument()
})

test('has an arrow only with `showArrow`', async () => {
    const screen = await render(popover({ isOpen: true }))
    const arrow = screen.getByTestId('popover').getByRole('img')
    await expect.element(screen.getByRole('dialog')).toBeVisible()
    await expect.element(arrow).not.toBeInTheDocument()

    await screen.rerender(popover({ isOpen: true, showArrow: true }))

    await expect.element(arrow).toBeVisible()
})

test('gives its render props to `className`', async () => {
    const screen = await render(
        popover({
            className: ({ placement }) => `on-${placement}`,
            isOpen: true,
            placement: 'bottom',
        })
    )

    await expect.element(screen.getByTestId('popover')).toHaveClass('on-bottom')
})

test("allows overriding each part's styles with `className`", async () => {
    const parts = (className: Record<string, string> = {}) => (
        <DialogTrigger isOpen>
            <Button>Details</Button>
            <Popover
                className={className.popover}
                data-testid='popover'
            >
                <PopoverDialog
                    aria-label='Release'
                    className={className.dialog}
                >
                    Fixes the build.
                </PopoverDialog>
            </Popover>
        </DialogTrigger>
    )
    const screen = await render(parts())
    const popover = screen.getByTestId('popover')
    const dialog = screen.getByRole('dialog')
    await expect.element(popover).toHaveClass('rounded-sm')
    await expect.element(dialog).toHaveClass('p-4')

    await screen.rerender(parts({ dialog: 'p-2', popover: 'rounded-none' }))

    await expect.element(popover).toHaveClass('rounded-none')
    await expect.element(popover).not.toHaveClass('rounded-sm')
    await expect.element(dialog).toHaveClass('p-2')
    await expect.element(dialog).not.toHaveClass('p-4')
})

test('gives refs to each of its parts', async () => {
    const popover = createRef<HTMLElement>()
    const dialog = createRef<HTMLElement>()

    const screen = await render(
        <DialogTrigger defaultOpen>
            <Button>Details</Button>
            <Popover
                data-testid='popover'
                ref={popover}
            >
                <PopoverDialog
                    aria-label='Details'
                    ref={dialog}
                >
                    Fixes the build.
                </PopoverDialog>
            </Popover>
        </DialogTrigger>
    )

    expect(popover.current).toBe(screen.getByTestId('popover').element())
    expect(dialog.current).toBe(screen.getByRole('dialog').element())
})
