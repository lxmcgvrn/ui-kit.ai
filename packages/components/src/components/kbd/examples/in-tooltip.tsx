import { IconPlus } from '@tabler/icons-react'
import { Button, Kbd, Tooltip, TooltipTrigger } from '@ui-kit.ai/components'

export default function KbdInTooltip() {
    return (
        <TooltipTrigger>
            <Button
                aria-label='Create'
                isIcon
            >
                <IconPlus />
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
