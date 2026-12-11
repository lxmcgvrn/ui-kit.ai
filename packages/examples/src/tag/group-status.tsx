'use client'

import { TagGroup, TagGroupItem, TagList } from '@ui-kit.ai/components'
import { LucideCircleAlert, LucideCircleCheck, LucideTriangleAlert } from 'lucide-react'

const BUILDS = [
  { icon: <LucideCircleCheck className='text-green-11' />, id: 'passed', name: 'Passed' },
  { icon: <LucideTriangleAlert className='text-yellow-11' />, id: 'flaky', name: 'Flaky' },
  { icon: <LucideCircleAlert className='text-red-11' />, id: 'failed', name: 'Failed' },
]

export default function TagGroupStatus() {
  return (
    <TagGroup aria-label='Build results'>
      <TagList items={BUILDS}>{(build) => <TagGroupItem slotLeft={build.icon}>{build.name}</TagGroupItem>}</TagList>
    </TagGroup>
  )
}
