import { Button, Tooltip, TooltipTrigger } from '@ui-kit.ai/components'

export default function TooltipPlacement() {
    return (
        <TooltipTrigger>
            <Button>Archive</Button>
            <Tooltip placement='right'>You can restore it for 30 days</Tooltip>
        </TooltipTrigger>
    )
}
