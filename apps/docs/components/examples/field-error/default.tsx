'use client'

import { Input, Label } from '@ui-kit.ai/components'
import { Form, FormTextField } from '@ui-kit.ai/components/react-hook-form'

export default function FieldErrorDefault() {
  return (
    <Form
      onSubmit={() => undefined}
      options={{
        errors: {
          name: {
            message: 'Full name is required',
            type: 'invalid_type',
          },
        },
      }}
    >
      <FormTextField name='name'>
        <Label className='opacity-50'>Full Name</Label>
        <Input
          className='opacity-50'
          placeholder='e.g. John Doe'
        />
      </FormTextField>
    </Form>
  )
}
