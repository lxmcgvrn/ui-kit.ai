'use client'

import type { AutocompleteProps as AriaAutocompleteProps } from 'react-aria-components'

import { Autocomplete as AriaAutocomplete, useFilter } from 'react-aria-components'

/**
 * A `SearchField` or `TextField` that filters a `Menu` or `ListBox` as people type.
 */
export function Autocomplete(props: AriaAutocompleteProps) {
    const { contains } = useFilter({ sensitivity: 'base' })
    const filter = (textValue: string, inputValue: string) => contains(textValue, inputValue)

    return (
        <AriaAutocomplete
            {...props}
            filter={props.filter ?? filter}
        />
    )
}
Autocomplete.displayName = 'Autocomplete'
