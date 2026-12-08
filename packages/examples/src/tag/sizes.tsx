'use client'

import { Button, Tag } from '@ui-kit.ai/components'

export default function TagSizes() {
  return (
    <div className='flex flex-wrap items-center gap-3'>
      <Tag size='sm'>Software</Tag>
      <Tag>Software</Tag>
      <Tag size='lg'>Software</Tag>
      <Button variant='secondary'>Export</Button>
    </div>
  )
}
