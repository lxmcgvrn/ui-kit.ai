import { Button, Tooltip, TooltipTrigger } from '@ui-kit.ai/components'

export default function TooltipTriggerExample() {
    return (
        <TooltipTrigger>
            <Button>Hover me</Button>
            <Tooltip>Only you can see this</Tooltip>
        </TooltipTrigger>
    )
}
