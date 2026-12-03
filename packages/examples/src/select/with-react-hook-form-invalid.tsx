'use client'

import { Description, Label, SelectButton } from '@ui-kit.ai/components'
import { Form, FormSelect } from '@ui-kit.ai/components/react-hook-form'
import { getMockOptions } from '@ui-kit.ai/mocks'

export default function SelectWithReactHookFormInvalid() {
  return (
    <Form onSubmit={() => undefined}>
      <FormSelect
        isInvalid
        items={getMockOptions({ withIcon: true, withSections: true })}
        name='select'
      >
        <Label>This is a label for a field</Label>
        <SelectButton />
        <Description>This is a description for a field</Description>
      </FormSelect>
    </Form>
  )
}
