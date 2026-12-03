'use client'

import { Description, Label, SelectButton } from '@ui-kit.ai/components'
import { Form, FormSelect } from '@ui-kit.ai/components/react-hook-form'
import { getMockOptions } from '@ui-kit.ai/mocks'

export default function FormSelectDisabledKeys() {
  return (
    <Form onSubmit={() => undefined}>
      <FormSelect
        disabledKeys={['carrot', 'spinach']}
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
