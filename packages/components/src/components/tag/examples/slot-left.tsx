import { Tag } from '@ui-kit.ai/components'
import { LucideCircleDot } from 'lucide-react'

export default function TagSlotLeft() {
    return (
        <div className='grid grid-cols-4 gap-4'>
            <Tag
                className='capitalize'
                slotLeft={<LucideCircleDot />}
            >
                default
            </Tag>
            <Tag
                className='capitalize'
                intent='success'
                slotLeft={<LucideCircleDot />}
            >
                success
            </Tag>
            <Tag
                className='capitalize'
                intent='warning'
                slotLeft={<LucideCircleDot />}
            >
                warning
            </Tag>
            <Tag
                className='capitalize'
                intent='error'
                slotLeft={<LucideCircleDot />}
            >
                error
            </Tag>
            <Tag
                className='capitalize'
                slotLeft={<LucideCircleDot />}
                variant='solid'
            >
                default
            </Tag>
            <Tag
                className='capitalize'
                intent='success'
                slotLeft={<LucideCircleDot />}
                variant='solid'
            >
                success
            </Tag>
            <Tag
                className='capitalize'
                intent='warning'
                slotLeft={<LucideCircleDot />}
                variant='solid'
            >
                warning
            </Tag>
            <Tag
                className='capitalize'
                intent='error'
                slotLeft={<LucideCircleDot />}
                variant='solid'
            >
                error
            </Tag>
        </div>
    )
}
