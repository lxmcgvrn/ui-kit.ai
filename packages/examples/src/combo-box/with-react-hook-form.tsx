'use client'

import {
  ComboBoxButton,
  ComboBoxFieldGroup,
  ComboBoxInput,
  Description,
  FieldButtonClear,
  Label,
  ListBox,
  ListBoxItem,
  Popover,
} from '@ui-kit.ai/components'
import { Form, FormComboBox } from '@ui-kit.ai/components/react-hook-form'
import { getMockOptions, type MockOption } from '@ui-kit.ai/mocks'
import { LucideSearch } from 'lucide-react'

export default function ComboBoxWithReactHookForm() {
  return (
    <Form onSubmit={() => undefined}>
      <FormComboBox
        defaultItems={getMockOptions({ withIcon: true })}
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
        <Popover>
          <ListBox>{renderOption}</ListBox>
        </Popover>
      </FormComboBox>
    </Form>
  )
}

function renderOption(option: MockOption) {
  return <ListBoxItem icon={option.icon}>{option.textValue}</ListBoxItem>
}
