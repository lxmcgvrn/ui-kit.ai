import { Tooltip, TooltipInfoButton, TooltipTrigger } from '@ui-kit.ai/components'

export default function TooltipDefault() {
    return (
        <TooltipTrigger defaultOpen>
            <TooltipInfoButton />
            <Tooltip placement='top'>Only you can see this</Tooltip>
        </TooltipTrigger>
    )
}
