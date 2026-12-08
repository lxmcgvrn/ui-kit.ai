'use client'

import { Tag, TagLink } from '@ui-kit.ai/components'

const TOPICS = ['Typography', 'Color theory', 'Motion design']

export default function TagTagLink() {
  return (
    <div className='flex flex-wrap gap-1.5'>
      {TOPICS.map((topic) => (
        <Tag key={topic}>
          <TagLink href={`#${topic}`}>{topic}</TagLink>
        </Tag>
      ))}
    </div>
  )
}
