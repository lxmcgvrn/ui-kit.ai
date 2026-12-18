'use client'

import type { FieldErrorProps as RACFieldErrorProps } from 'react-aria-components'

import { type ForwardedRef } from 'react'
import { FieldError as RACFieldError } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

export interface FieldErrorProps extends RACFieldErrorProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLElement>
}

/**
 * A {@linkcode FieldError} displays validation errors for a form field.
 */
export function FieldError({ ref, ...props }: FieldErrorProps) {
    return (
        <RACFieldError
            {...props}
            className={(renderProps) =>
                twMerge(
                    'error text-lo-contrast block text-sm font-medium',
                    'mt-1',
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
            ref={ref}
        />
    )
}
FieldError.displayName = 'FieldError'
