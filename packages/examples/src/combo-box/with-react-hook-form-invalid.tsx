'use client'

import {
  Collection,
  ComboBoxButton,
  ComboBoxFieldGroup,
  ComboBoxInput,
  Description,
  FieldButtonClear,
  Label,
  ListBox,
  ListBoxItem,
  ListBoxSection,
  ListBoxSectionHeader,
  Popover,
} from '@ui-kit.ai/components'
import { Form, FormComboBox } from '@ui-kit.ai/components/react-hook-form'
import { getMockOptions, type MockOption, type MockOptionsSection } from '@ui-kit.ai/mocks'
import { LucideSearch } from 'lucide-react'

export default function ComboBoxWithReactHookFormInvalid() {
  return (
    <Form onSubmit={() => undefined}>
      <FormComboBox
        defaultItems={getMockOptions({ withIcon: true, withSections: true })}
        isInvalid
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
          <ListBox>{renderSection}</ListBox>
        </Popover>
      </FormComboBox>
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
