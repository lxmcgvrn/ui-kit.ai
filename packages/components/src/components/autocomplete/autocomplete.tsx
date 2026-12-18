'use client'

import type { AutocompleteProps as AriaAutocompleteProps } from 'react-aria-components'

import { Autocomplete as AriaAutocomplete, useFilter } from 'react-aria-components'

import type { ListBox } from '../list-box/list-box'
import type { Menu } from '../menu/menu'
import type { SearchField } from '../search-field/search-field'
import type { TextField } from '../text-field/text-field'

export interface AutocompleteProps extends AriaAutocompleteProps {}

/**
 * {@linkcode Autocomplete} filters the suggestions in a {@linkcode Menu} or {@linkcode ListBox} as a user types in a
 * {@linkcode TextField} or {@linkcode SearchField}.
 */
export function Autocomplete(props: AutocompleteProps) {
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
