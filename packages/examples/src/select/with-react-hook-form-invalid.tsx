'use client'

import {
  Collection,
  Description,
  Label,
  ListBox,
  ListBoxItem,
  ListBoxSection,
  ListBoxSectionHeader,
  Popover,
  SelectButton,
} from '@ui-kit.ai/components'
import { Form, FormSelect } from '@ui-kit.ai/components/react-hook-form'
import { getMockOptions, type MockOption, type MockOptionsSection } from '@ui-kit.ai/mocks'

export default function SelectWithReactHookFormInvalid() {
  return (
    <Form onSubmit={() => undefined}>
      <FormSelect
        isInvalid
        name='select'
      >
        <Label>This is a label for a field</Label>
        <SelectButton />
        <Description>This is a description for a field</Description>
        <Popover>
          <ListBox items={getMockOptions({ withIcon: true, withSections: true })}>{renderSection}</ListBox>
        </Popover>
      </FormSelect>
    </Form>
  )
}

function renderOption(option: MockOption) {
  return <ListBoxItem icon={option.icon}>{option.textValue}</ListBoxItem>
}

function renderSection(section: MockOptionsSection) {
  return (
    <ListBoxSection id={section.id}>
      <ListBoxSectionHeader>{section.textValue}</ListBoxSectionHeader>
      <Collection items={section.items}>{renderOption}</Collection>
    </ListBoxSection>
  )
}
