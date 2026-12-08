import type { AutocompleteProps as RACAutocompleteProps } from 'react-aria-components'

import { Autocomplete as RACAutocomplete, useFilter } from 'react-aria-components'

/** Filters a `Menu` or `ListBox` from a `TextField` or `SearchField`. */
export function Autocomplete(props: RACAutocompleteProps) {
  const { contains } = useFilter({ sensitivity: 'base' })

  return (
    <RACAutocomplete
      {...props}
      filter={props.filter ?? contains}
    />
  )
}
Autocomplete.displayName = 'Autocomplete'
