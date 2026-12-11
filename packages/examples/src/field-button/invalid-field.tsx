'use client'

import { FieldButton, FieldGroup, Input, TextField } from '@ui-kit.ai/components'
import { LucideEye, LucideX } from 'lucide-react'

export default function FieldButtonInvalidField() {
  return (
    <TextField
      aria-label='API key'
      defaultValue='Expired key'
      isInvalid
    >
      <FieldGroup>
        <Input isBorderless />
        <FieldButton aria-label='Clear field'>
          <LucideX />
        </FieldButton>
        <FieldButton aria-label='Toggle visibility'>
          <LucideEye />
        </FieldButton>
      </FieldGroup>
    </TextField>
  )
}
