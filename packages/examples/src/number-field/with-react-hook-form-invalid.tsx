'use client'

import { FieldGroup, Input, Label, NumberFieldDecrementButton, NumberFieldIncrementButton } from '@ui-kit.ai/components'
import { Form, FormNumberField } from '@ui-kit.ai/components/react-hook-form'

export default function NumberFieldWithReactHookFormInvalid() {
  return (
    <Form onSubmit={() => undefined}>
      <FormNumberField
        isInvalid
        minValue={1}
        name='quantity'
      >
        <Label>This is a label for a field</Label>
        <FieldGroup>
          <Input
            isBorderless
            placeholder='Enter a quantity'
          />
          <NumberFieldDecrementButton />
          <NumberFieldIncrementButton />
        </FieldGroup>
      </FormNumberField>
    </Form>
  )
}
