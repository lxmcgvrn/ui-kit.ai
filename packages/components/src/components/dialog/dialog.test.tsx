import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import {
    Dialog,
    DialogCloseButton,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogModal,
    DialogModalOverlay,
    type DialogModalOverlayProps,
    DialogTitle,
    DialogTrigger,
} from './dialog'

const modal = (props?: Partial<DialogModalOverlayProps>, onPress?: () => void) => (
    <>
        <p>The page behind</p>
        <DialogTrigger>
            <Button>Open</Button>
            <DialogModalOverlay {...props}>
                <DialogModal>
                    <Dialog>
                        <DialogHeader>
                            <DialogTitle>Publish</DialogTitle>
                            <DialogCloseButton onPress={onPress} />
                        </DialogHeader>
                        <DialogContent>Publish 1.0.0?</DialogContent>
                        <DialogFooter>
                            <Button slot='close'>Cancel</Button>
                        </DialogFooter>
                    </Dialog>
                </DialogModal>
            </DialogModalOverlay>
        </DialogTrigger>
    </>
)

test('opens from its trigger, named by its title', async () => {
    const screen = await render(modal())
    await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument()

    await screen.getByRole('button', { name: 'Open' }).click()

    const dialog = screen.getByRole('dialog', { name: 'Publish' })
    await expect.element(dialog.getByRole('heading', { level: 3, name: 'Publish' })).toBeVisible()
    await expect.element(dialog.getByText('Publish 1.0.0?')).toBeVisible()
})

test.each(['Close', 'Cancel'])('closes with its %s button, and gives focus back', async (name) => {
    const screen = await render(modal())
    await screen.getByRole('button', { name: 'Open' }).click()

    await screen.getByRole('button', { name }).click()

    await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument()
    await expect.element(screen.getByRole('button', { name: 'Open' })).toHaveFocus()
})

test("calls its close button's `onPress` as it closes", async () => {
    const onPress = vi.fn()
    const screen = await render(modal({}, onPress))
    await screen.getByRole('button', { name: 'Open' }).click()

    await screen.getByRole('button', { name: 'Close' }).click()

    expect(onPress).toHaveBeenCalledOnce()
    await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument()
})

test('closes with Escape', async () => {
    const screen = await render(modal())
    await screen.getByRole('button', { name: 'Open' }).click()
    await expect.element(screen.getByRole('dialog')).toBeVisible()

    await userEvent.keyboard('{Escape}')

    await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument()
})

test('closes when pressed outside', async () => {
    const screen = await render(modal())
    await screen.getByRole('button', { name: 'Open' }).click()

    await screen.getByText('The page behind').click({ force: true })

    await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument()
})

test('stays open when pressed outside, if `isDismissable` is false', async () => {
    const screen = await render(modal({ isDismissable: false }))
    await screen.getByRole('button', { name: 'Open' }).click()

    await screen.getByText('The page behind').click({ force: true })

    await expect.element(screen.getByRole('dialog')).toBeVisible()
})

test("gives its modal's and its close button's state to class names that are functions", async () => {
    const screen = await render(
        <DialogModal
            className={({ state }) => (state.isOpen ? 'on' : 'off')}
            data-testid='modal'
            isOpen
        >
            <Dialog aria-label='Publish'>
                <DialogCloseButton
                    className={({ isDisabled }) => (isDisabled ? 'on' : 'off')}
                    isDisabled
                />
            </Dialog>
        </DialogModal>
    )

    await expect.element(screen.getByTestId('modal')).toHaveClass('on')
    await expect.element(screen.getByRole('button', { name: 'Close' })).toHaveClass('on')
})

test("puts each part's `className` over its own", async () => {
    const screen = await render(
        <DialogModal
            className='items-end'
            data-testid='modal'
            isOpen
        >
            <Dialog
                className='outline-1'
                data-testid='dialog'
            >
                <DialogHeader
                    className='p-6'
                    data-testid='header'
                >
                    <DialogTitle className='text-xl'>Publish</DialogTitle>
                    <DialogCloseButton className='px-8' />
                </DialogHeader>
                <DialogContent
                    className='p-6'
                    data-testid='content'
                >
                    Publish 1.0.0?
                </DialogContent>
                <DialogFooter
                    className='p-6'
                    data-testid='footer'
                >
                    You can undo this.
                </DialogFooter>
            </Dialog>
        </DialogModal>
    )

    await expect.element(screen.getByTestId('modal')).toHaveClass('items-end')
    await expect.element(screen.getByTestId('dialog')).toHaveClass('outline-1')
    await expect.element(screen.getByRole('heading')).toHaveClass('text-xl')
    await expect.element(screen.getByRole('button', { name: 'Close' })).toHaveClass('px-8')
    for (const part of ['header', 'content', 'footer'])
        await expect.element(screen.getByTestId(part)).toHaveClass('p-6')
})

test('gives refs to each of its parts', async () => {
    const overlay = createRef<HTMLDivElement>()
    const modal = createRef<HTMLDivElement>()
    const dialog = createRef<HTMLElement>()
    const header = createRef<HTMLElement>()
    const title = createRef<HTMLHeadingElement>()
    const closeButton = createRef<HTMLButtonElement>()
    const content = createRef<HTMLDivElement>()
    const footer = createRef<HTMLElement>()

    await render(
        <DialogModalOverlay
            isOpen
            ref={overlay}
        >
            <DialogModal ref={modal}>
                <Dialog ref={dialog}>
                    <DialogHeader ref={header}>
                        <DialogTitle ref={title}>Publish</DialogTitle>
                        <DialogCloseButton ref={closeButton} />
                    </DialogHeader>
                    <DialogContent ref={content}>Publish 1.0.0?</DialogContent>
                    <DialogFooter ref={footer}>You can undo this.</DialogFooter>
                </Dialog>
            </DialogModal>
        </DialogModalOverlay>
    )

    expect(overlay.current?.tagName).toBe('DIV')
    expect(modal.current?.tagName).toBe('DIV')
    expect(dialog.current?.tagName).toBe('SECTION')
    expect(header.current?.tagName).toBe('HEADER')
    expect(title.current?.tagName).toBe('H3')
    expect(closeButton.current?.tagName).toBe('BUTTON')
    expect(content.current?.tagName).toBe('DIV')
    expect(footer.current?.tagName).toBe('FOOTER')
})
