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

export default function TooltipPlacement() {
    return (
        <div
            className='grid grid-cols-3 gap-2'
            data-example-layout
        >
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowUpLeft />
                </Button>
                <Tooltip placement='top left'>top left</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowUp />
                </Button>
                <Tooltip placement='top'>top</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowUpRight />
                </Button>
                <Tooltip placement='top right'>top right</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowLeft />
                </Button>
                <Tooltip placement='left'>left</Tooltip>
            </TooltipTrigger>
            <div />
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowRight />
                </Button>
                <Tooltip placement='right'>right</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowDownLeft />
                </Button>
                <Tooltip placement='bottom left'>bottom left</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowDown />
                </Button>
                <Tooltip placement='bottom'>bottom</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowDownRight />
                </Button>
                <Tooltip placement='bottom right'>bottom right</Tooltip>
            </TooltipTrigger>
        </div>
    )
}
