import { IconStar } from '@tabler/icons-react'
import { Button } from '@ui-kit.ai/components'

export default function ButtonSlotRight() {
    return (
        <div
            className='m-auto flex gap-2'
            data-example-layout
        >
            <Button
                slotRight={<IconStar />}
                variant='primary'
            >
                Primary
            </Button>
            <Button
                slotRight={<IconStar />}
                variant='secondary'
            >
                Secondary
            </Button>
            <Button
                slotRight={<IconStar />}
                variant='tertiary'
            >
                Tertiary
            </Button>
        </div>
    )
}
