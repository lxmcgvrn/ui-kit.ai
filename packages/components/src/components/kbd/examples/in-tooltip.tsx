import { Button, Kbd, Tooltip, TooltipTrigger } from '@ui-kit.ai/components'
import { LucidePlus } from 'lucide-react'

export default function KbdInTooltip() {
    return (
        <TooltipTrigger>
            <Button
                aria-label='Create'
                isIcon
            >
                <LucidePlus />
            </Button>
            <Tooltip
                defaultOpen
                isOpen
                placement='right'
            >
                Create
                <Kbd>C</Kbd>
            </Tooltip>
        </TooltipTrigger>
    )
}
