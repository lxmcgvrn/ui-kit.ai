'use client'

import { ComboBoxButton, ComboBoxFieldGroup, ComboBoxInput, Description, FieldButtonClear, Label } from '@ui-kit.ai/components'
import { Form, FormComboBox } from '@ui-kit.ai/components/react-hook-form'
import { getMockOptions } from '@ui-kit.ai/mocks'
import { LucideSearch } from 'lucide-react'

export default function FormComboBoxDisabledKeys() {
  return (
    <Form onSubmit={() => undefined}>
      <FormComboBox
        disabledKeys={['carrot', 'spinach']}
        items={getMockOptions({ withIcon: true, withSections: true })}
        name='combobox'
      >
        <Label>This is a label for a field</Label>
        <ComboBoxFieldGroup>
          <ComboBoxInput
            icon={<LucideSearch />}
            isBorderless
            placeholder='Type to search...'
          />
          <FieldButtonClear />
          <ComboBoxButton />
        </ComboBoxFieldGroup>
        <Description>This is a description for a field</Description>
      </FormComboBox>
    </Form>
  )
}
