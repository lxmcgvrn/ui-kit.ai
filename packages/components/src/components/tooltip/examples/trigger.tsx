import { Button, Tooltip, TooltipTrigger } from '@ui-kit.ai/components'

export default function TooltipTriggerExample() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <TooltipTrigger>
                <Button>Hover me</Button>
                <Tooltip>This is the tooltip</Tooltip>
            </TooltipTrigger>
        </div>
    )
}
