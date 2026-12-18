'use client'

import type { ListBoxProps as AriaListBoxProps } from 'react-aria-components'

import { ListBox as AriaListBox } from 'react-aria-components'

import type { OptionsSchema } from '../../types/options'

import { OptionRenderer } from '../options/options'

type ListBoxProps<T extends OptionsSchema<'listbox'> = OptionsSchema<'listbox'>> = Omit<
    AriaListBoxProps<T>,
    'children' | 'layout' | 'orientation'
>

/**
 * A list of options, from which people select one or more.
 */
export function ListBox<T extends OptionsSchema<'listbox'> = OptionsSchema<'listbox'>>({
    showCheckmarkOnSelected = true,
    ...props
}: ListBoxProps<T> & {
    /**
     * Whether to show a checkmark next to the selected options.
     */
    showCheckmarkOnSelected?: boolean
}) {
    return (
        <AriaListBox
            {...props}
            className={(renderProps) => (
                typeof props.className === 'function'
                    ? props.className(renderProps)
                    : props.className,
                'outline-0'
            )}
        >
            {(props) => (
                <OptionRenderer
                    {...props}
                    showCheckmarkOnSelected={showCheckmarkOnSelected}
                    type='listbox'
                />
            )}
        </AriaListBox>
    )
}
ListBox.displayName = 'ListBox'
