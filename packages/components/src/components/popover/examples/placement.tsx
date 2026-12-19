import { Button, DialogTrigger, Heading, Popover, PopoverDialog } from '@ui-kit.ai/components'
import {
    LucideArrowUp,
    LucideArrowUpLeft,
    LucideArrowUpRight,
    LucideMoveDown,
    LucideMoveDownLeft,
    LucideMoveDownRight,
    LucideMoveLeft,
    LucideMoveRight,
} from 'lucide-react'

export default function PopoverPlacement() {
    return (
        <div className='grid grid-cols-3 gap-2'>
            <DialogTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <LucideArrowUpLeft className='size-4' />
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
                    <LucideArrowUp className='size-4' />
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
                    <LucideArrowUpRight className='size-4' />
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
                    <LucideMoveLeft className='size-4' />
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
                    <LucideMoveRight className='size-4' />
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
                    <LucideMoveDownLeft className='size-4' />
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
                    <LucideMoveDown className='size-4' />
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
                    <LucideMoveDownRight className='size-4' />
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
