'use client'

import { Text as RACText } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import type { LabelProps } from '../label/label'

export interface DescriptionProps extends LabelProps {}

/**
 * Help text for a field, which screen readers read with it.
 */
export function Description(props: DescriptionProps) {
    return (
        <RACText
            {...props}
            className={twMerge(
                'mb-1 block w-fit cursor-default last:mt-2',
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
