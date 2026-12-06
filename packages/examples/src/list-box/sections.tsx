'use client'

import { Collection, ListBox, ListBoxItem, ListBoxSection, ListBoxSectionHeader } from '@ui-kit.ai/components'
import { getMockOptions, type MockOption, type MockOptionsSection } from '@ui-kit.ai/mocks'

export default function ListBoxSections() {
  return (
    <ListBox
      aria-label='Produce'
      items={getMockOptions({
        withIcon: true,
        withSections: true,
      })}
      selectionMode='single'
    >
      {renderSection}
    </ListBox>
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
