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
            className='m-auto grid grid-cols-3 gap-2'
            data-example-layout
        >
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowUpLeft className='size-4' />
                </Button>
                <Tooltip placement='top left'>top left</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowUp className='size-4' />
                </Button>
                <Tooltip placement='top'>top</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowUpRight className='size-4' />
                </Button>
                <Tooltip placement='top right'>top right</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowLeft className='size-4' />
                </Button>
                <Tooltip placement='left'>left</Tooltip>
            </TooltipTrigger>
            <div />
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowRight className='size-4' />
                </Button>
                <Tooltip placement='right'>right</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowDownLeft className='size-4' />
                </Button>
                <Tooltip placement='bottom left'>bottom left</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowDown className='size-4' />
                </Button>
                <Tooltip placement='bottom'>bottom</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowDownRight className='size-4' />
                </Button>
                <Tooltip placement='bottom right'>bottom right</Tooltip>
            </TooltipTrigger>
        </div>
    )
}
