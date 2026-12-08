'use client'

import { Tag } from '@ui-kit.ai/components'
import { LucideRepeat } from 'lucide-react'

export default function TagDefault() {
  return (
    <div className='flex flex-wrap gap-1.5'>
      <Tag>Software</Tag>
      <Tag>Travel</Tag>
      <Tag slotLeft={<LucideRepeat />}>Recurring</Tag>
    </div>
  )
}
