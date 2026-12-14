import { render, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'

import { Button } from '../button'
import { DialogTrigger } from '../dialog'
import { Drawer, DrawerCloseButton, DrawerContent, DrawerHeader, DrawerTitle } from '../drawer'

function renderDrawer() {
    return render(
        <DialogTrigger>
            <Button>View transaction</Button>
            <Drawer>
                <DrawerHeader>
                    <DrawerTitle>Transaction details</DrawerTitle>
                    <DrawerCloseButton />
                </DrawerHeader>
                <DrawerContent>Coffee, 4.50</DrawerContent>
            </Drawer>
        </DialogTrigger>
    )
}

it('opens with an accessible title', async () => {
    const user = userEvent.setup()
    const { getByRole } = renderDrawer()

    await user.click(getByRole('button', { name: 'View transaction' }))

    expect(getByRole('dialog', { name: 'Transaction details' })).toBeInTheDocument()
})

it('closes via the close button', async () => {
    const user = userEvent.setup()
    const { getByRole, queryByRole } = renderDrawer()

    await user.click(getByRole('button', { name: 'View transaction' }))
    await user.click(getByRole('button', { name: 'Close' }))

    await waitFor(() => expect(queryByRole('dialog')).not.toBeInTheDocument())
})

it('closes on Escape', async () => {
    const user = userEvent.setup()
    const { getByRole, queryByRole } = renderDrawer()

    await user.click(getByRole('button', { name: 'View transaction' }))
    await user.keyboard('{Escape}')

    await waitFor(() => expect(queryByRole('dialog')).not.toBeInTheDocument())
})

it('reports close requests when controlled', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    const { getByRole } = render(
        <Drawer
            isOpen
            onOpenChange={onOpenChange}
        >
            <DrawerHeader>
                <DrawerTitle>Transaction details</DrawerTitle>
                <DrawerCloseButton />
            </DrawerHeader>
        </Drawer>
    )

    await user.click(getByRole('button', { name: 'Close' }))

    expect(onOpenChange).toHaveBeenCalledWith(false)
})
