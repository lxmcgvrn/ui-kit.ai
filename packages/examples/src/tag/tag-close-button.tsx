'use client'

import { Tag, TagCloseButton, TagLink } from '@ui-kit.ai/components'
import { useState } from 'react'

const TOPICS = ['Typography', 'Color theory', 'Motion design']

export default function TagTagCloseButton() {
  const [topics, setTopics] = useState(TOPICS)

  const unfollow = (topic: string) => {
    setTopics((current) => current.filter((followed) => followed !== topic))
  }

  return (
    <div className='flex flex-wrap gap-1.5'>
      {topics.map((topic) => (
        <Tag
          aria-label={topic}
          key={topic}
          role='group'
        >
          <TagLink href={`#${topic}`}>{topic}</TagLink>
          <TagCloseButton
            aria-label={`Unfollow ${topic}`}
            onPress={() => {
              unfollow(topic)
            }}
          />
        </Tag>
      ))}
    </div>
  )
}
