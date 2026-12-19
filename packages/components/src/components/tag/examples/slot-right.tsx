import { Tag } from '@ui-kit.ai/components'
import { LucideCircleDot } from 'lucide-react'

export default function TagSlotRight() {
    return (
        <div className='grid grid-cols-4 gap-4'>
            <Tag
                className='capitalize'
                slotRight={<LucideCircleDot />}
            >
                default
            </Tag>
            <Tag
                className='capitalize'
                intent='success'
                slotRight={<LucideCircleDot />}
            >
                success
            </Tag>
            <Tag
                className='capitalize'
                intent='warning'
                slotRight={<LucideCircleDot />}
            >
                warning
            </Tag>
            <Tag
                className='capitalize'
                intent='error'
                slotRight={<LucideCircleDot />}
            >
                error
            </Tag>
            <Tag
                className='capitalize'
                slotRight={<LucideCircleDot />}
                variant='solid'
            >
                default
            </Tag>
            <Tag
                className='capitalize'
                intent='success'
                slotRight={<LucideCircleDot />}
                variant='solid'
            >
                success
            </Tag>
            <Tag
                className='capitalize'
                intent='warning'
                slotRight={<LucideCircleDot />}
                variant='solid'
            >
                warning
            </Tag>
            <Tag
                className='capitalize'
                intent='error'
                slotRight={<LucideCircleDot />}
                variant='solid'
            >
                error
            </Tag>
        </div>
    )
}
