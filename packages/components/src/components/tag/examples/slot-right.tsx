import { IconCircleDot } from '@tabler/icons-react'
import { Tag } from '@ui-kit.ai/components'

export default function TagSlotRight() {
    return (
        <div
            className='m-auto grid grid-cols-4 gap-4'
            data-example-layout
        >
            <Tag
                className='capitalize'
                slotRight={<IconCircleDot />}
            >
                default
            </Tag>
            <Tag
                className='capitalize'
                intent='success'
                slotRight={<IconCircleDot />}
            >
                success
            </Tag>
            <Tag
                className='capitalize'
                intent='warning'
                slotRight={<IconCircleDot />}
            >
                warning
            </Tag>
            <Tag
                className='capitalize'
                intent='error'
                slotRight={<IconCircleDot />}
            >
                error
            </Tag>
            <Tag
                className='capitalize'
                slotRight={<IconCircleDot />}
                variant='solid'
            >
                default
            </Tag>
            <Tag
                className='capitalize'
                intent='success'
                slotRight={<IconCircleDot />}
                variant='solid'
            >
                success
            </Tag>
            <Tag
                className='capitalize'
                intent='warning'
                slotRight={<IconCircleDot />}
                variant='solid'
            >
                warning
            </Tag>
            <Tag
                className='capitalize'
                intent='error'
                slotRight={<IconCircleDot />}
                variant='solid'
            >
                error
            </Tag>
        </div>
    )
}
