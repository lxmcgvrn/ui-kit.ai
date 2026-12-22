import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import type { PopoverProps } from './popover'

import { Button } from '../button/button'
import { DialogTrigger } from '../dialog/dialog'
import { Popover, PopoverDialog } from './popover'

const popover = (props?: Partial<PopoverProps>) => (
    <DialogTrigger>
        <Button>Details</Button>
        <Popover {...props}>
            <PopoverDialog aria-label='Release'>Fixes the build.</PopoverDialog>
        </Popover>
    </DialogTrigger>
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

    await userEvent.click(document.documentElement, { position: { x: 5, y: 500 } })

    await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument()
})

test('has an arrow only with `showArrow`', async () => {
    const ref = createRef<HTMLElement>()
    const screen = await render(popover({ isOpen: true, ref }))
    expect(ref.current?.querySelector('svg')).not.toBeInTheDocument()

    await screen.rerender(popover({ isOpen: true, ref, showArrow: true }))

    expect(ref.current?.querySelector('svg')).toBeInTheDocument()
})

test('puts its `className` over its own, and gives its state to one that is a function', async () => {
    const ref = createRef<HTMLElement>()
    const screen = await render(popover({ className: 'rounded-none', isOpen: true, ref }))
    expect(ref.current?.classList).toContain('rounded-none')
    expect(
        [...(ref.current?.classList ?? [])].filter((name) => name.startsWith('rounded'))
    ).toHaveLength(1)

    await screen.rerender(
        popover({
            className: ({ placement }) => `on-${placement}`,
            isOpen: true,
            placement: 'bottom',
            ref,
        })
    )

    expect(ref.current?.classList).toContain('on-bottom')
})

test("puts its dialog's `className` over its own", async () => {
    const screen = await render(
        <DialogTrigger defaultOpen>
            <Button>Details</Button>
            <Popover>
                <PopoverDialog
                    aria-label='Release'
                    className='p-2'
                >
                    Fixes the build.
                </PopoverDialog>
            </Popover>
        </DialogTrigger>
    )

    await expect.element(screen.getByRole('dialog')).toHaveClass('p-2')
    await expect.element(screen.getByRole('dialog')).not.toHaveClass('p-4')
})

test('gives refs to each of its parts', async () => {
    const popover = createRef<HTMLElement>()
    const dialog = createRef<HTMLElement>()

    await render(
        <DialogTrigger defaultOpen>
            <Button>Details</Button>
            <Popover ref={popover}>
                <PopoverDialog
                    aria-label='Details'
                    ref={dialog}
                >
                    Fixes the build.
                </PopoverDialog>
            </Popover>
        </DialogTrigger>
    )

    expect(popover.current?.tagName).toBe('DIV')
    expect(dialog.current?.tagName).toBe('SECTION')
})
