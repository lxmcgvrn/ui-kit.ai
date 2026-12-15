'use client'

import { Button, Tooltip, TooltipTrigger } from '@ui-kit.ai/components'

export default function TooltipTriggerExample() {
    return (
        <TooltipTrigger>
            <Button>Hover me</Button>
            <Tooltip>This is the tooltip</Tooltip>
        </TooltipTrigger>
    )
}
