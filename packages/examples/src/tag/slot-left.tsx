'use client'

import { Tag } from '@ui-kit.ai/components'
import { CircleDotIcon } from 'lucide-react'

export default function TagSlotLeft() {
    return (
        <div className='grid grid-cols-4 gap-4'>
            <Tag
                className='capitalize'
                slotLeft={<CircleDotIcon />}
            >
                default
            </Tag>
            <Tag
                className='capitalize'
                intent='success'
                slotLeft={<CircleDotIcon />}
            >
                success
            </Tag>
            <Tag
                className='capitalize'
                intent='warning'
                slotLeft={<CircleDotIcon />}
            >
                warning
            </Tag>
            <Tag
                className='capitalize'
                intent='error'
                slotLeft={<CircleDotIcon />}
            >
                error
            </Tag>
            <Tag
                className='capitalize'
                slotLeft={<CircleDotIcon />}
                variant='solid'
            >
                default
            </Tag>
            <Tag
                className='capitalize'
                intent='success'
                slotLeft={<CircleDotIcon />}
                variant='solid'
            >
                success
            </Tag>
            <Tag
                className='capitalize'
                intent='warning'
                slotLeft={<CircleDotIcon />}
                variant='solid'
            >
                warning
            </Tag>
            <Tag
                className='capitalize'
                intent='error'
                slotLeft={<CircleDotIcon />}
                variant='solid'
            >
                error
            </Tag>
        </div>
    )
}
