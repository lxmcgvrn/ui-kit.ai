'use client'

import { Tag, TagButton } from '@ui-kit.ai/components'
import { LucidePlus } from 'lucide-react'

export default function TagEmpty() {
  return (
    <div className='flex flex-wrap gap-1.5'>
      <Tag>Software</Tag>
      <Tag isEmpty>
        <TagButton slotLeft={<LucidePlus />}>Add category</TagButton>
      </Tag>
    </div>
  )
}
