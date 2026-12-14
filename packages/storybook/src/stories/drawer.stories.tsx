import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import {
    Button,
    DialogTrigger,
    Drawer,
    DrawerCloseButton,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
} from '@ui-kit.ai/components'

function Template(props: ComponentProps<typeof Drawer>) {
    return (
        <DialogTrigger>
            <Button variant='secondary'>View transaction</Button>
            <Drawer {...props}>
                <DrawerHeader>
                    <DrawerTitle>Transaction details</DrawerTitle>
                    <DrawerCloseButton />
                </DrawerHeader>

                <DrawerContent>
                    <dl className='grid grid-cols-2 gap-y-2 text-sm'>
                        <dt className='text-lo-contrast'>Merchant</dt>
                        <dd>Corner Bakery</dd>
                        <dt className='text-lo-contrast'>Amount</dt>
                        <dd>£4.50</dd>
                        <dt className='text-lo-contrast'>Date</dt>
                        <dd>12 Dec 2026</dd>
                        <dt className='text-lo-contrast'>Status</dt>
                        <dd>Settled</dd>
                    </dl>
                </DrawerContent>

                <DrawerFooter>
                    <Button
                        className='ml-auto'
                        slot='close'
                        variant='secondary'
                    >
                        Done
                    </Button>
                </DrawerFooter>
            </Drawer>
        </DialogTrigger>
    )
}

const meta = {
    component: Drawer,
    title: 'Drawer',
} satisfies Meta<typeof Drawer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    args: { children: null },
    parameters: {
        displayName: 'Default',
    },
    render: Template,
}

export const Left: Story = {
    args: { children: null, side: 'left' },
    parameters: {
        displayName: 'Side: `left`',
    },
    render: Template,
}
