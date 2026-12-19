import { Button, DialogTrigger, Heading, Popover, PopoverDialog } from '@ui-kit.ai/components'
import {
    ArrowUpIcon,
    ArrowUpLeftIcon,
    ArrowUpRightIcon,
    MoveDownIcon,
    MoveDownLeftIcon,
    MoveDownRightIcon,
    MoveLeftIcon,
    MoveRightIcon,
} from 'lucide-react'

export default function PopoverPlacement() {
    return (
        <div className='grid grid-cols-3 gap-2'>
            <DialogTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <ArrowUpLeftIcon className='size-4' />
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
                    <ArrowUpIcon className='size-4' />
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
                    <ArrowUpRightIcon className='size-4' />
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
                    <MoveLeftIcon className='size-4' />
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
                    <MoveRightIcon className='size-4' />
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
                    <MoveDownLeftIcon className='size-4' />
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
                    <MoveDownIcon className='size-4' />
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
                    <MoveDownRightIcon className='size-4' />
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
