'use client'

import { Button } from '@ui-kit.ai/components'

export default function ButtonDestructive() {
  return (
    <div className='flex gap-2'>
      <Button
        isDestructive
        variant='primary'
      >
        Primary
      </Button>
      <Button
        isDestructive
        variant='secondary'
      >
        Secondary
      </Button>
      <Button
        isDestructive
        variant='tertiary'
      >
        Tertiary
      </Button>
    </div>
  )
}
