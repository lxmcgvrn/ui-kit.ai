'use client'

import type { ListBoxProps as RACListBoxProps } from 'react-aria-components'

import { ListBox as RACListBox } from 'react-aria-components'

import type { OptionsSchema } from '../../types/options'

import { mergeClassName } from '../../lib/merge-class-name'
import { OptionRenderer } from '../options/options'

export interface ListBoxProps<
    T extends OptionsSchema<'listbox'> = OptionsSchema<'listbox'>,
> extends Omit<RACListBoxProps<T>, 'children' | 'layout' | 'orientation'> {
    /**
     * Whether to show a checkmark next to the selected options.
     */
    showCheckmarkOnSelected?: boolean
}

/**
 * {@linkcode ListBox} shows a list of options that a user can select one or more of, by mouse or keyboard.
 *
 * @see https://react-aria.adobe.com/ListBox
 */
export function ListBox<T extends OptionsSchema<'listbox'> = OptionsSchema<'listbox'>>({
    showCheckmarkOnSelected = true,
    ...props
}: ListBoxProps<T>) {
    return (
        <RACListBox
            {...props}
            className={mergeClassName('outline-0', props.className)}
        >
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
