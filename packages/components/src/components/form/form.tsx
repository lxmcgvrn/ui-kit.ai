'use client'

import type { ForwardedRef } from 'react'
import type { FormProps as RACFormProps } from 'react-aria-components'

import { Form as RACForm } from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

export interface FormProps extends RACFormProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLFormElement>
}

/**
 * {@linkcode Form} stacks a set of fields, checks them when it's submitted, and focuses the first that's invalid.
 *
 * @see https://react-aria.adobe.com/Form
 */
export function Form(props: FormProps) {
    return (
        <RACForm
            {...props}
            className={twMerge('flex w-full flex-col items-start gap-4', props.className)}
        />
    )
}
Form.displayName = 'Form'
