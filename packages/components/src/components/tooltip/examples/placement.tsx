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
import { Button, Tooltip, TooltipTrigger } from '@ui-kit.ai/components'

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

export default function TooltipPlacement() {
    return (
        <div
            className='grid grid-cols-3 gap-2 *:nth-5:col-start-3'
            data-example-layout
        >
            {PLACEMENTS.map(({ icon, placement }) => (
                <TooltipTrigger key={placement}>
                    <Button
                        aria-label={placement}
                        isIcon
                        variant='secondary'
                    >
                        {icon}
                    </Button>
                    <Tooltip placement={placement}>{placement}</Tooltip>
                </TooltipTrigger>
            ))}
        </div>
    )
}
