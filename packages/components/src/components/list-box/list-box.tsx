import type { ListBoxProps as RACListBoxProps } from 'react-aria-components'

import { ListBox as RACListBox } from 'react-aria-components'

import type { OptionsSchema } from '../lib/types/options'

import { OptionRenderer } from '../lib/options'

export interface ListBoxProps<T extends OptionsSchema<'listbox'> = OptionsSchema<'listbox'>>
  extends Omit<RACListBoxProps<T>, 'children' | 'layout' | 'orientation'> {
  /** When `true`, ListBox renders a checkmark next to the selected option(s). */
  showCheckmarkOnSelected?: boolean
}

/** A list of options, one or more of them selectable. */
export function ListBox<T extends OptionsSchema<'listbox'> = OptionsSchema<'listbox'>>({
  showCheckmarkOnSelected = true,
  ...props
}: ListBoxProps<T>) {
  return (
    <RACListBox {...props}>
      {(props) => (
        <OptionRenderer
          {...props}
          showCheckmarkOnSelected={showCheckmarkOnSelected}
          type='listbox'
        />
      )}
    </RACListBox>
  )
}
ListBox.displayName = 'ListBox'
