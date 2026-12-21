import { IconCircleDot } from '@tabler/icons-react'
import { Tag } from '@ui-kit.ai/components'

export default function TagSlotLeft() {
    return (
        <div
            className='m-auto grid grid-cols-4 gap-4'
            data-example-layout
        >
            <Tag
                className='capitalize'
                slotLeft={<IconCircleDot />}
            >
                default
            </Tag>
            <Tag
                className='capitalize'
                intent='success'
                slotLeft={<IconCircleDot />}
            >
                success
            </Tag>
            <Tag
                className='capitalize'
                intent='warning'
                slotLeft={<IconCircleDot />}
            >
                warning
            </Tag>
            <Tag
                className='capitalize'
                intent='error'
                slotLeft={<IconCircleDot />}
            >
                error
            </Tag>
            <Tag
                className='capitalize'
                slotLeft={<IconCircleDot />}
                variant='solid'
            >
                default
            </Tag>
            <Tag
                className='capitalize'
                intent='success'
                slotLeft={<IconCircleDot />}
                variant='solid'
            >
                success
            </Tag>
            <Tag
                className='capitalize'
                intent='warning'
                slotLeft={<IconCircleDot />}
                variant='solid'
            >
                warning
            </Tag>
            <Tag
                className='capitalize'
                intent='error'
                slotLeft={<IconCircleDot />}
                variant='solid'
            >
                error
            </Tag>
        </div>
    )
}
