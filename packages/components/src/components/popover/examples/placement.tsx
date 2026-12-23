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
import { Button, DialogTrigger, Popover, PopoverDialog } from '@ui-kit.ai/components'

const PLACEMENTS = [
    { icon: <IconArrowUpLeft />, placement: 'top left' },
    { icon: <IconArrowUp />, placement: 'top' },
    { icon: <IconArrowUpRight />, placement: 'top right' },
    { icon: <IconArrowLeft />, placement: 'left' },
    { icon: <IconArrowRight />, placement: 'right' },
    { icon: <IconArrowDownLeft />, placement: 'bottom left' },
    { icon: <IconArrowDown />, placement: 'bottom' },
    { icon: <IconArrowDownRight />, placement: 'bottom right' },
] as const

export default function PopoverPlacement() {
    return (
        <div
            className='grid grid-cols-3 gap-2 *:nth-5:col-start-3'
            data-example-layout
        >
            {PLACEMENTS.map(({ icon, placement }) => (
                <DialogTrigger key={placement}>
                    <Button
                        aria-label={placement}
                        isIcon
                        variant='secondary'
                    >
                        {icon}
                    </Button>
                    <Popover placement={placement}>
                        <PopoverDialog aria-label='Help'>Contact support for help.</PopoverDialog>
                    </Popover>
                </DialogTrigger>
            ))}
        </div>
    )
}
