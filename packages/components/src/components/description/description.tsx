'use client'

import type { ForwardedRef } from 'react'

import { Text as RACText } from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

import type { LabelProps } from '../label/label'

export interface DescriptionProps extends Omit<LabelProps, 'ref'> {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLElement>
}

/**
 * {@linkcode Description} gives a field a line of help text, which screen readers read out along with the field.
 */
export function Description(props: DescriptionProps) {
    return (
        <RACText
            {...props}
            className={twMerge(
                'mb-1 block w-fit cursor-default',
                // Below the field, where React Aria may add hidden elements after it.
                'nth-last-[1_of_:not([aria-hidden],[type=hidden])]:mt-2',
                'text-lo-contrast text-sm font-normal',
                'group-invalid:error',
                'group-disabled:cursor-not-allowed group-disabled:opacity-50',
                props.className
            )}
            slot='description'
        />
    )
}
Description.displayName = 'Description'
