'use client'

import { Description, Label, Radio } from '@ui-kit.ai/components'
import { Form, FormRadioGroup } from '@ui-kit.ai/components/react-hook-form'

export default function RadioGroupWithReactHookFormInvalid() {
  return (
    <Form onSubmit={() => undefined}>
      <FormRadioGroup
        isInvalid
        name='plan'
      >
        <Label>This is a label for a field</Label>
        <Radio
          description='Optional description'
          label='Item A'
          value='item-a'
        />
        <Radio
          description='Optional description'
          label='Item B'
          value='item-b'
        />
        <Description>This is a description for a field</Description>
      </FormRadioGroup>
    </Form>
  )
}
