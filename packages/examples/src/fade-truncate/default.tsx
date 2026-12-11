'use client'

import { FadeTruncate } from '@ui-kit.ai/components'

const RECENT_FILES = [
  'field-notes/2026/coastal-survey/tide-pool-counts-north-shore.csv',
  'field-notes/2026/coastal-survey/photos/heron-colony-dawn.jpg',
  'drafts/grant-renewal.md',
]

export default function FadeTruncateDefault() {
  return (
    <ul className='border-neutral-a4 text-neutral-12 flex w-64 max-w-full min-w-32 resize-x flex-col gap-2 overflow-hidden rounded-md border p-3 text-sm'>
      {RECENT_FILES.map((path) => (
        <li key={path}>
          <FadeTruncate>{path}</FadeTruncate>
        </li>
      ))}
    </ul>
  )
}
