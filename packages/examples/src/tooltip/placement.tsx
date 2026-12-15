'use client'

import { Button, Tooltip, TooltipTrigger } from '@ui-kit.ai/components'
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

export default function TooltipPlacement() {
    return (
        <div className='grid grid-cols-3 gap-2'>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <ArrowUpLeftIcon className='h-4 w-4' />
                </Button>
                <Tooltip placement='top left'>top left</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <ArrowUpIcon className='h-4 w-4' />
                </Button>
                <Tooltip placement='top'>top</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <ArrowUpRightIcon className='h-4 w-4' />
                </Button>
                <Tooltip placement='top right'>top right</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <MoveLeftIcon className='h-4 w-4' />
                </Button>
                <Tooltip placement='left'>left</Tooltip>
            </TooltipTrigger>
            <div />
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <MoveRightIcon className='h-4 w-4' />
                </Button>
                <Tooltip placement='right'>right</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <MoveDownLeftIcon className='h-4 w-4' />
                </Button>
                <Tooltip placement='bottom left'>bottom left</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <MoveDownIcon className='h-4 w-4' />
                </Button>
                <Tooltip placement='bottom'>bottom</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
                <Button
                    isIcon
                    variant='secondary'
                >
                    <MoveDownRightIcon className='h-4 w-4' />
                </Button>
                <Tooltip placement='bottom right'>bottom right</Tooltip>
            </TooltipTrigger>
        </div>
    )
}
