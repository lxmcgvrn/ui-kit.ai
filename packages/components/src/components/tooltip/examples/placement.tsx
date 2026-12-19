import { Button, Tooltip, TooltipTrigger } from '@ui-kit.ai/components'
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

export default function TooltipPlacement() {
    return (
        <div className='grid grid-cols-3 gap-2'>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <LucideArrowUpLeft className='size-4' />
                </Button>
                <Tooltip placement='top left'>top left</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <LucideArrowUp className='size-4' />
                </Button>
                <Tooltip placement='top'>top</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <LucideArrowUpRight className='size-4' />
                </Button>
                <Tooltip placement='top right'>top right</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <LucideMoveLeft className='size-4' />
                </Button>
                <Tooltip placement='left'>left</Tooltip>
            </TooltipTrigger>
            <div />
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <LucideMoveRight className='size-4' />
                </Button>
                <Tooltip placement='right'>right</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <LucideMoveDownLeft className='size-4' />
                </Button>
                <Tooltip placement='bottom left'>bottom left</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <LucideMoveDown className='size-4' />
                </Button>
                <Tooltip placement='bottom'>bottom</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <LucideMoveDownRight className='size-4' />
                </Button>
                <Tooltip placement='bottom right'>bottom right</Tooltip>
            </TooltipTrigger>
        </div>
    )
}
