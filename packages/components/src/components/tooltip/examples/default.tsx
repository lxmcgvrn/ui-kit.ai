import { Tooltip, TooltipInfoButton, TooltipTrigger } from '@ui-kit.ai/components'

export default function TooltipDefault() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <TooltipTrigger defaultOpen>
                <TooltipInfoButton />
                <Tooltip placement='top'>This is the tooltip</Tooltip>
            </TooltipTrigger>
        </div>
    )
}
