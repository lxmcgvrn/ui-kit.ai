'use client'

import { FieldButton } from '@ui-kit.ai/components'
import { LucideCopy, LucideEye, LucideX } from 'lucide-react'

export default function FieldButtonInvalidField() {
  return (
    <div className='error'>
      <div className='flex gap-2'>
        <FieldButton aria-label='Clear field'>
          <LucideX />
        </FieldButton>
        <FieldButton aria-label='Toggle visibility'>
          <LucideEye />
        </FieldButton>
        <FieldButton aria-label='Copy to clipboard'>
          <LucideCopy />
        </FieldButton>
      </div>
    </div>
  )
}
