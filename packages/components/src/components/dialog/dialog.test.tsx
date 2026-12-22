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
    await expect.element(screen.getByRole('dialog')).toBeVisible()

    await screen.getByText('The page behind').click({ force: true })

    await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument()
})

test('stays open when pressed outside, if `isDismissable` is false', async () => {
    const screen = await render(modal({ isDismissable: false }))
    await screen.getByRole('button', { name: 'Open' }).click()

    await screen.getByText('The page behind').click({ force: true })

    await expect.element(screen.getByRole('dialog')).toBeVisible()
})

test("gives its modal's and its close button's render props to `className`", async () => {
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

test("allows overriding each part's styles with `className`", async () => {
    const parts = (className: Record<string, string> = {}) => (
        <DialogModal
            className={className.modal}
            data-testid='modal'
            isOpen
        >
            <Dialog className={className.dialog}>
                <DialogHeader
                    className={className.header}
                    data-testid='header'
                >
                    <DialogTitle className={className.title}>Publish</DialogTitle>
                    <DialogCloseButton className={className.closeButton} />
                </DialogHeader>
                <DialogContent
                    className={className.content}
                    data-testid='content'
                >
                    Publish 1.0.0?
                </DialogContent>
                <DialogFooter
                    className={className.footer}
                    data-testid='footer'
                >
                    You can undo this.
                </DialogFooter>
            </Dialog>
        </DialogModal>
    )
    const screen = await render(parts())
    const modal = screen.getByTestId('modal')
    const dialog = screen.getByRole('dialog')
    const header = screen.getByTestId('header')
    const title = screen.getByRole('heading')
    const closeButton = screen.getByRole('button', { name: 'Close' })
    const content = screen.getByTestId('content')
    const footer = screen.getByTestId('footer')
    await expect.element(modal).toHaveClass('items-center')
    await expect.element(dialog).toHaveClass('outline-0')
    await expect.element(header).toHaveClass('p-4')
    await expect.element(title).toHaveClass('text-base')
    await expect.element(closeButton).toHaveClass('px-2')
    await expect.element(content).toHaveClass('p-4')
    await expect.element(footer).toHaveClass('p-4')

    await screen.rerender(
        parts({
            closeButton: 'px-8',
            content: 'p-6',
            dialog: 'outline-1',
            footer: 'p-6',
            header: 'p-6',
            modal: 'items-end',
            title: 'text-xl',
        })
    )

    await expect.element(modal).toHaveClass('items-end')
    await expect.element(modal).not.toHaveClass('items-center')
    await expect.element(dialog).toHaveClass('outline-1')
    await expect.element(dialog).not.toHaveClass('outline-0')
    await expect.element(header).toHaveClass('p-6')
    await expect.element(header).not.toHaveClass('p-4')
    await expect.element(title).toHaveClass('text-xl')
    await expect.element(title).not.toHaveClass('text-base')
    await expect.element(closeButton).toHaveClass('px-8')
    await expect.element(closeButton).not.toHaveClass('px-2')
    await expect.element(content).toHaveClass('p-6')
    await expect.element(content).not.toHaveClass('p-4')
    await expect.element(footer).toHaveClass('p-6')
    await expect.element(footer).not.toHaveClass('p-4')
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

    const screen = await render(
        <DialogModalOverlay
            data-testid='overlay'
            isOpen
            ref={overlay}
        >
            <DialogModal
                data-testid='modal'
                ref={modal}
            >
                <Dialog ref={dialog}>
                    <DialogHeader
                        data-testid='header'
                        ref={header}
                    >
                        <DialogTitle ref={title}>Publish</DialogTitle>
                        <DialogCloseButton ref={closeButton} />
                    </DialogHeader>
                    <DialogContent
                        data-testid='content'
                        ref={content}
                    >
                        Publish 1.0.0?
                    </DialogContent>
                    <DialogFooter
                        data-testid='footer'
                        ref={footer}
                    >
                        You can undo this.
                    </DialogFooter>
                </Dialog>
            </DialogModal>
        </DialogModalOverlay>
    )

    expect(overlay.current).toBe(screen.getByTestId('overlay').element())
    expect(modal.current).toBe(screen.getByTestId('modal').element())
    expect(dialog.current).toBe(screen.getByRole('dialog').element())
    expect(header.current).toBe(screen.getByTestId('header').element())
    expect(title.current).toBe(screen.getByRole('heading').element())
    expect(closeButton.current).toBe(screen.getByRole('button', { name: 'Close' }).element())
    expect(content.current).toBe(screen.getByTestId('content').element())
    expect(footer.current).toBe(screen.getByTestId('footer').element())
})
