'use client'

import { Tag, TagLink } from '@ui-kit.ai/components'

const INTENTS = [undefined, 'success', 'warning', 'error'] as const

export default function TagTagLink() {
  return (
    <div className='grid grid-cols-4 gap-4'>
      {INTENTS.map((intent) => (
        <Tag
          className='capitalize'
          intent={intent}
          key={`${intent ?? 'default'}-default`}
        >
          <TagLink href='#'>{intent ?? 'default'}</TagLink>
        </Tag>
      ))}
      {INTENTS.map((intent) => (
        <Tag
          className='capitalize'
          intent={intent}
          key={`${intent ?? 'default'}-solid`}
          variant='filled'
        >
          <TagLink href='#'>{intent ?? 'default'}</TagLink>
        </Tag>
      ))}
    </div>
  )
}
