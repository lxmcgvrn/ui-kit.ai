import { IconStar } from '@tabler/icons-react'
import { Button } from '@ui-kit.ai/components'

export default function ButtonSlotLeft() {
    return (
        <div
            className='m-auto flex gap-2'
            data-example-layout
        >
            <Button
                slotLeft={<IconStar />}
                variant='primary'
            >
                Primary
            </Button>
            <Button
                slotLeft={<IconStar />}
                variant='secondary'
            >
                Secondary
            </Button>
            <Button
                slotLeft={<IconStar />}
                variant='tertiary'
            >
                Tertiary
            </Button>
        </div>
    )
}
