'use client'

import { Tag, TagButton } from '@ui-kit.ai/components'

const INTENTS = [undefined, 'success', 'warning', 'error'] as const

export default function TagTagButton() {
  return (
    <div className='grid grid-cols-4 gap-4'>
      {INTENTS.map((intent) => (
        <Tag
          className='capitalize'
          intent={intent}
          key={`${intent ?? 'default'}-default`}
        >
          <TagButton>{intent ?? 'default'}</TagButton>
        </Tag>
      ))}
      {INTENTS.map((intent) => (
        <Tag
          className='capitalize'
          intent={intent}
          key={`${intent ?? 'default'}-solid`}
          variant='filled'
        >
          <TagButton>{intent ?? 'default'}</TagButton>
        </Tag>
      ))}
    </div>
  )
}
