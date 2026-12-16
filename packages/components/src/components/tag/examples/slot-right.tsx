'use client'

import { Tag } from '@ui-kit.ai/components'
import { CircleDotIcon } from 'lucide-react'

export default function TagSlotRight() {
    return (
        <div className='grid grid-cols-4 gap-4'>
            <Tag
                className='capitalize'
                slotRight={<CircleDotIcon />}
            >
                default
            </Tag>
            <Tag
                className='capitalize'
                intent='success'
                slotRight={<CircleDotIcon />}
            >
                success
            </Tag>
            <Tag
                className='capitalize'
                intent='warning'
                slotRight={<CircleDotIcon />}
            >
                warning
            </Tag>
            <Tag
                className='capitalize'
                intent='error'
                slotRight={<CircleDotIcon />}
            >
                error
            </Tag>
            <Tag
                className='capitalize'
                slotRight={<CircleDotIcon />}
                variant='solid'
            >
                default
            </Tag>
            <Tag
                className='capitalize'
                intent='success'
                slotRight={<CircleDotIcon />}
                variant='solid'
            >
                success
            </Tag>
            <Tag
                className='capitalize'
                intent='warning'
                slotRight={<CircleDotIcon />}
                variant='solid'
            >
                warning
            </Tag>
            <Tag
                className='capitalize'
                intent='error'
                slotRight={<CircleDotIcon />}
                variant='solid'
            >
                error
            </Tag>
        </div>
    )
}
