'use client'

import { FieldButtonClear, FieldGroup, Input, Label } from '@ui-kit.ai/components'
import { Form, FormTextField } from '@ui-kit.ai/components/react-hook-form'
import { LucideAtSign } from 'lucide-react'

export default function TextFieldWithReactHookFormInvalid() {
  return (
    <Form onSubmit={() => undefined}>
      <FormTextField
        isInvalid
        name='email'
      >
        <Label>This is a label for a field</Label>
        <FieldGroup>
          <Input
            icon={<LucideAtSign />}
            isBorderless
            placeholder='Enter your email address'
          />
          <FieldButtonClear />
        </FieldGroup>
      </FormTextField>
    </Form>
  )
}
