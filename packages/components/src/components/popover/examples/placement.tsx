import {
    IconArrowDown,
    IconArrowDownLeft,
    IconArrowDownRight,
    IconArrowLeft,
    IconArrowRight,
    IconArrowUp,
    IconArrowUpLeft,
    IconArrowUpRight,
} from '@tabler/icons-react'
import { Button, DialogTrigger, Heading, Popover, PopoverDialog } from '@ui-kit.ai/components'

export default function PopoverPlacement() {
    return (
        <div
            className='m-auto grid grid-cols-3 gap-2'
            data-example-layout
        >
            <DialogTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowUpLeft className='size-4' />
                </Button>
                <Popover placement='top left'>
                    <PopoverDialog>
                        <Heading
                            className='mb-2 text-base'
                            level={3}
                            slot='title'
                        >
                            Help
                        </Heading>
                        <p className='text-sm'>
                            For help accessing your account, please contact support.
                        </p>
                    </PopoverDialog>
                </Popover>
            </DialogTrigger>
            <DialogTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowUp className='size-4' />
                </Button>
                <Popover placement='top'>
                    <PopoverDialog>
                        <Heading
                            className='mb-2 text-base'
                            level={3}
                            slot='title'
                        >
                            Help
                        </Heading>
                        <p className='text-sm'>
                            For help accessing your account, please contact support.
                        </p>
                    </PopoverDialog>
                </Popover>
            </DialogTrigger>
            <DialogTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowUpRight className='size-4' />
                </Button>
                <Popover placement='top right'>
                    <PopoverDialog>
                        <Heading
                            className='mb-2 text-base'
                            level={3}
                            slot='title'
                        >
                            Help
                        </Heading>
                        <p className='text-sm'>
                            For help accessing your account, please contact support.
                        </p>
                    </PopoverDialog>
                </Popover>
            </DialogTrigger>
            <DialogTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowLeft className='size-4' />
                </Button>
                <Popover placement='left'>
                    <PopoverDialog>
                        <Heading
                            className='mb-2 text-base'
                            level={3}
                            slot='title'
                        >
                            Help
                        </Heading>
                        <p className='text-sm'>
                            For help accessing your account, please contact support.
                        </p>
                    </PopoverDialog>
                </Popover>
            </DialogTrigger>
            <div />
            <DialogTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowRight className='size-4' />
                </Button>
                <Popover placement='right'>
                    <PopoverDialog>
                        <Heading
                            className='mb-2 text-base'
                            level={3}
                            slot='title'
                        >
                            Help
                        </Heading>
                        <p className='text-sm'>
                            For help accessing your account, please contact support.
                        </p>
                    </PopoverDialog>
                </Popover>
            </DialogTrigger>
            <DialogTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowDownLeft className='size-4' />
                </Button>
                <Popover placement='bottom left'>
                    <PopoverDialog>
                        <Heading
                            className='mb-2 text-base'
                            level={3}
                            slot='title'
                        >
                            Help
                        </Heading>
                        <p className='text-sm'>
                            For help accessing your account, please contact support.
                        </p>
                    </PopoverDialog>
                </Popover>
            </DialogTrigger>
            <DialogTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowDown className='size-4' />
                </Button>
                <Popover placement='bottom'>
                    <PopoverDialog>
                        <Heading
                            className='mb-2 text-base'
                            level={3}
                            slot='title'
                        >
                            Help
                        </Heading>
                        <p className='text-sm'>
                            For help accessing your account, please contact support.
                        </p>
                    </PopoverDialog>
                </Popover>
            </DialogTrigger>
            <DialogTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowDownRight className='size-4' />
                </Button>
                <Popover placement='bottom right'>
                    <PopoverDialog>
                        <Heading
                            className='mb-2 text-base'
                            level={3}
                            slot='title'
                        >
                            Help
                        </Heading>
                        <p className='text-sm'>
                            For help accessing your account, please contact support.
                        </p>
                    </PopoverDialog>
                </Popover>
            </DialogTrigger>
        </div>
    )
}
