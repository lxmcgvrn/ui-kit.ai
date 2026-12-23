import { Button, Tooltip, TooltipTrigger } from '@ui-kit.ai/components'

export default function TooltipTriggerExample() {
    return (
        <TooltipTrigger>
            <Button>Publish</Button>
            <Tooltip>Publishes to npm</Tooltip>
        </TooltipTrigger>
    )
}
