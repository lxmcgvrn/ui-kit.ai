'use client'

import type { ForwardedRef, ReactNode } from 'react'
import type { InputProps as RACInputProps } from 'react-aria-components'

import { Input as RACInput } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import type { TextField } from '../text-field/text-field'

import { fieldVariants } from '../../styles/field-variants'

const inputStyles = tv({
    base: ['px-3', 'text-sm', 'w-full', 'text-start align-middle'],
    extend: fieldVariants,
    variants: {
        hasIcon: {
            false: '',
            true: 'pl-[theme(height.ui-element)]',
        },
    },
})

export interface InputProps extends RACInputProps {
    /**
     * An icon shown at the start of the input.
     */
    icon?: ReactNode
    /**
     * Whether to hide the field's border, such as when it sits inside another bordered element.
     */
    isBorderless?: boolean
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLInputElement>
}

/**
 * {@linkcode Input} is the text box inside a field, such as a {@linkcode TextField}, with an optional icon at the start
 * of it.
 */
export const Input = ({ icon, isBorderless, ref, ...props }: InputProps) => {
    return (
        <div className='relative inline-flex w-full items-center'>
            {icon != null ? (
                <div
                    className={twMerge(
                        'h-ui-element w-[theme(height.ui-element)]',
                        'text-placeholder',
                        'absolute inset-x-0 top-0',
                        'flex items-center justify-center',
                        'pointer-events-none',
                        '[&_svg]:size-3 [&_svg]:shrink-0'
                    )}
                >
                    {icon}
                </div>
            ) : null}
            <RACInput
                {...props}
                className={(rp) =>
                    twMerge(
                        inputStyles({
                            ...rp,
                            hasIcon: Boolean(icon),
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
Input.displayName = 'Input'
