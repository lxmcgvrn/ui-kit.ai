'use client'

import { Tag, TagButton } from '@ui-kit.ai/components'
import { LucidePlus, LucideRotateCcw } from 'lucide-react'

export default function TagTagButton() {
  return (
    <div className='flex flex-wrap gap-1.5'>
      <Tag>
        <TagButton slotLeft={<LucideRotateCcw />}>Reset 3 overrides</TagButton>
      </Tag>
      <Tag>
        <TagButton
          aria-label='Add category'
          isIcon
          slotLeft={<LucidePlus />}
        />
      </Tag>
    </div>
  )
}
