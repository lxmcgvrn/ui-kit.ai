'use client'

import type { ComponentProps, ForwardedRef } from 'react'
import type { SearchFieldProps as RACSearchFieldProps } from 'react-aria-components'

import { IconX } from '@tabler/icons-react'
import { SearchField as RACSearchField } from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

import { FieldButton } from '../field-button/field-button'
import { Input } from '../input/input'
import { Tooltip, TooltipTrigger } from '../tooltip/tooltip'

/* -----------------------------------------------------------------------------
 * SearchField
 * ---------------------------------------------------------------------------*/

export interface SearchFieldProps extends RACSearchFieldProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode SearchField} lets a user type a search query, and clear it with its button or by pressing Escape.
 *
 * @see https://react-aria.adobe.com/SearchField
 */
export function SearchField({ children = <Input />, ref, ...props }: SearchFieldProps) {
    return (
        <RACSearchField
            {...props}
            className={(renderProps) =>
                twMerge(
                    'group relative w-full',
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
            ref={ref}
        >
            {children}
        </RACSearchField>
    )
}
SearchField.displayName = 'SearchField'

/* -----------------------------------------------------------------------------
 * SearchFieldClearButton
 * ---------------------------------------------------------------------------*/

export interface SearchFieldClearButtonProps extends ComponentProps<typeof FieldButton> {}

/**
 * {@linkcode SearchFieldClearButton} clears a {@linkcode SearchField}.
 */
export function SearchFieldClearButton(props: SearchFieldClearButtonProps) {
    return (
        <TooltipTrigger delay={0}>
            <FieldButton
                {...props}
                className={(renderProps) =>
                    twMerge(
                        'group-empty:invisible',
                        typeof props.className === 'function'
                            ? props.className(renderProps)
                            : props.className
                    )
                }
                slot='clear'
            >
                <IconX aria-hidden />
            </FieldButton>

            <Tooltip placement='top'>Clear</Tooltip>
        </TooltipTrigger>
    )
}
SearchFieldClearButton.displayName = 'SearchFieldClearButton'
