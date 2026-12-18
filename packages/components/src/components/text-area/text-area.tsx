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

export interface TextAreaProps extends RACTextAreaProps {
    /**
     * Whether to hide the field's border, such as when it sits inside another bordered element.
     */
    isBorderless?: boolean
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLTextAreaElement>
}

/**
 * {@linkcode TextArea} lets a user enter text that spans several lines, such as a comment or a long message.
 *
 * @see https://react-aria.adobe.com/TextField
 */
export const TextArea = ({ isBorderless, ref, ...props }: TextAreaProps) => {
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
