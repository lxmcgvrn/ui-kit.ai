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
        <div className='grid grid-cols-3 gap-2'>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowUpLeft className='h-4 w-4' />
                </Button>
                <Tooltip placement='top left'>top left</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowUp className='h-4 w-4' />
                </Button>
                <Tooltip placement='top'>top</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowUpRight className='h-4 w-4' />
                </Button>
                <Tooltip placement='top right'>top right</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowLeft className='h-4 w-4' />
                </Button>
                <Tooltip placement='left'>left</Tooltip>
            </TooltipTrigger>
            <div />
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowRight className='h-4 w-4' />
                </Button>
                <Tooltip placement='right'>right</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowDownLeft className='h-4 w-4' />
                </Button>
                <Tooltip placement='bottom left'>bottom left</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowDown className='h-4 w-4' />
                </Button>
                <Tooltip placement='bottom'>bottom</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <IconArrowDownRight className='h-4 w-4' />
                </Button>
                <Tooltip placement='bottom right'>bottom right</Tooltip>
            </TooltipTrigger>
        </div>
    )
}
