'use client'

import { Description, Label, ListBox, ListBoxItem, Popover, SelectButton } from '@ui-kit.ai/components'
import { Form, FormSelect } from '@ui-kit.ai/components/react-hook-form'
import { getMockOptions, type MockOption } from '@ui-kit.ai/mocks'

export default function SelectWithReactHookForm() {
  return (
    <Form onSubmit={() => undefined}>
      <FormSelect name='select'>
        <Label>This is a label for a field</Label>
        <SelectButton />
        <Description>This is a description for a field</Description>
        <Popover>
          <ListBox items={getMockOptions({ withIcon: true })}>{renderOption}</ListBox>
        </Popover>
      </FormSelect>
    </Form>
  )
}

function renderOption(option: MockOption) {
  return <ListBoxItem icon={option.icon}>{option.textValue}</ListBoxItem>
}
