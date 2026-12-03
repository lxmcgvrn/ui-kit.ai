'use client'

import { Checkbox, Description, Label } from '@ui-kit.ai/components'
import { Form, FormCheckboxGroup } from '@ui-kit.ai/components/react-hook-form'

export default function CheckboxGroupWithReactHookFormInvalid() {
  return (
    <Form onSubmit={() => undefined}>
      <FormCheckboxGroup
        isInvalid
        name='preferences'
      >
        <Label>This is a label for a field</Label>
        <Checkbox
          description='Optional description'
          label='Item A'
          value='item-a'
        />
        <Checkbox
          description='Optional description'
          label='Item B'
          value='item-b'
        />
        <Description>This is a description for a field</Description>
      </FormCheckboxGroup>
    </Form>
  )
}
