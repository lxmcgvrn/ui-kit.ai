import { IconPlus } from '@tabler/icons-react'
import { Button, Kbd, Tooltip, TooltipTrigger } from '@ui-kit.ai/components'

export default function KbdInTooltip() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <TooltipTrigger>
                <Button
                    aria-label='Create'
                    isIcon
                >
                    <IconPlus />
                </Button>
                <Tooltip>
                    Create
                    <Kbd>C</Kbd>
                </Tooltip>
            </TooltipTrigger>
        </div>
    )
}
