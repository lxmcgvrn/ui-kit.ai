'use client'

import type { ForwardedRef } from 'react'
import type { TextAreaProps as RACTextAreaProps } from 'react-aria-components'

import { TextArea as RACTextArea } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { fieldVariants } from '../../styles/field-variants'

const textAreaStyles = tv({
    base: ['px-3 py-1.5', 'text-sm', 'w-full', 'text-start align-middle', 'min-h-24'],
    extend: fieldVariants,
})

/**
 * An TextArea is a primitive component used when composing fields, (e.g.
 * TextField, SearchField, NumberField).
 */
export const TextArea = ({
    isBorderless,
    ref,
    ...props
}: RACTextAreaProps & {
    isBorderless?: boolean
    ref?: ForwardedRef<HTMLTextAreaElement>
}) => {
    return (
        <div className='relative inline-flex w-full items-center'>
            <RACTextArea
                {...props}
                className={(rp) =>
                    twMerge(
                        textAreaStyles({
                            ...rp,
                            isBorderless,
                        }),
                        typeof props.className === 'function'
                            ? props.className(rp)
                            : props.className
                    )
                }
                data-variant-borderless={isBorderless}
                ref={ref}
            />
        </div>
    )
}
TextArea.displayName = 'TextArea'
