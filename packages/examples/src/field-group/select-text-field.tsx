'use client'

import { FieldGroup, Input, ListBox, ListBoxItem, Popover, Select, SelectButton, TextField } from '@ui-kit.ai/components'

export default function FieldGroupSelectTextField() {
  return (
    <FieldGroup>
      <Select
        aria-label='Country'
        className='border-r-mid border-r'
        name='country'
      >
        <SelectButton isBorderless />
        <Popover>
          <ListBox>
            <ListBoxItem id='ireland'>Ireland</ListBoxItem>
            <ListBoxItem id='united-kingdom'>United Kingdom</ListBoxItem>
          </ListBox>
        </Popover>
      </Select>

      <TextField aria-label='City'>
        <Input
          isBorderless
          placeholder='Enter your city...'
        />
      </TextField>
    </FieldGroup>
  )
}
