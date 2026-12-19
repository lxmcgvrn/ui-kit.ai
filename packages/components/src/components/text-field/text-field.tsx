'use client'

import type { ComponentProps, ComponentPropsWithoutRef, ForwardedRef } from 'react'
import type { TextFieldProps as AriaTextFieldProps } from 'react-aria-components'

import { ClipboardIcon, EyeIcon, EyeOffIcon, XIcon } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import {
    TextField as AriaTextField,
    ButtonContext as FieldButtonContext,
    useSlottedContext,
} from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

import { FieldButton } from '../field-button/field-button'
import { Input } from '../input/input'
import { Tooltip, TooltipTrigger } from '../tooltip/tooltip'

export interface TextFieldProps extends AriaTextFieldProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode TextField} lets a user enter a single line of plain text with the keyboard, with a label and help.
 *
 * @see https://react-aria.adobe.com/TextField
 */
export function TextField({ children = <Input />, ref, ...props }: TextFieldProps) {
    const givenValue = props.value ?? props.defaultValue ?? ''
    const [value, setValue] = useState<AriaTextFieldProps['value']>(givenValue)
    const [previousGivenValue, setPreviousGivenValue] = useState(givenValue)

    if (givenValue !== previousGivenValue) {
        setPreviousGivenValue(givenValue)
        setValue(givenValue)
    }

    const [type, setType] = useState<AriaTextFieldProps['type']>(props.type)

    const clearValue = useCallback(() => {
        setValue('')
    }, [])

    const toggleVisibility = useCallback(() => {
        setType((c) => (c === 'password' ? 'text' : 'password'))
    }, [])

    const copyValue = useCallback(() => {
        if (value == null) return

        return navigator.clipboard.writeText(value)
        // .then(() => toast.success(i18n.copied_to_clipboard)) // ToDo: Add toast
    }, [value])

    const buttonContext: Record<
        'slots',
        Record<string, ComponentPropsWithoutRef<typeof FieldButton>>
    > = useMemo(() => {
        return {
            slots: {
                clear: {
                    isDisabled: value == null || props.isDisabled === true || props.isReadOnly,
                    onPress: clearValue,
                },
                copy: {
                    isDisabled: value == null,
                    onPress: copyValue,
                },
                visibility: {
                    onPress: toggleVisibility,
                    value: type === 'password' ? 'hidden' : 'visible',
                },
            },
        }
    }, [value, props.isDisabled, props.isReadOnly, clearValue, copyValue, toggleVisibility, type])

    return (
        <FieldButtonContext.Provider value={buttonContext}>
            <AriaTextField
                {...props}
                className={(rp) =>
                    twMerge(
                        'group invalid:error relative w-full',
                        typeof props.className === 'function'
                            ? props.className(rp)
                            : props.className
                    )
                }
                onChange={(v) => {
                    setValue(v)
                    props.onChange?.(v)
                }}
                ref={ref}
                type={type}
                value={value}
            >
                {(renderProps) =>
                    typeof children === 'function' ? children(renderProps) : children
                }
            </AriaTextField>
        </FieldButtonContext.Provider>
    )
}
TextField.displayName = 'TextField'

export interface TextFieldClearButtonProps extends ComponentProps<typeof FieldButton> {}

/**
 * {@linkcode TextFieldClearButton} clears a {@linkcode TextField}.
 */
export function TextFieldClearButton(props: TextFieldClearButtonProps) {
    return (
        <TooltipTrigger delay={0}>
            <FieldButton
                {...props}
                className={(renderProps) =>
                    twMerge(
                        'transition-opacity',
                        'group:placeholder-shown:invisible group:placeholder-shown:hidden group:placeholder-shown:opacity-0',
                        typeof props.className === 'function'
                            ? props.className(renderProps)
                            : props.className
                    )
                }
                slot='clear'
            >
                <XIcon />
            </FieldButton>

            <Tooltip placement='top'>Clear</Tooltip>
        </TooltipTrigger>
    )
}
TextFieldClearButton.displayName = 'TextFieldClearButton'

export interface TextFieldCopyButtonProps extends ComponentProps<typeof FieldButton> {}

/**
 * {@linkcode TextFieldCopyButton} copies a {@linkcode TextField}'s value.
 */
export function TextFieldCopyButton(props: TextFieldCopyButtonProps) {
    return (
        <TooltipTrigger delay={0}>
            <FieldButton
                {...props}
                slot='copy'
            >
                <ClipboardIcon />
            </FieldButton>

            <Tooltip placement='top'>Copy to clipboard</Tooltip>
        </TooltipTrigger>
    )
}
TextFieldCopyButton.displayName = 'TextFieldCopyButton'

export interface TextFieldVisibilityButtonProps extends ComponentProps<typeof FieldButton> {}

/**
 * {@linkcode TextFieldVisibilityButton} shows or hides a {@linkcode TextField}'s value, such as a password.
 */
export function TextFieldVisibilityButton(props: TextFieldVisibilityButtonProps) {
    const context = useSlottedContext(FieldButtonContext, 'visibility')

    return (
        <TooltipTrigger delay={0}>
            <FieldButton
                {...props}
                slot='visibility'
            >
                {context?.value === 'hidden' ? <EyeOffIcon /> : <EyeIcon />}
            </FieldButton>

            <Tooltip placement='top'>{context?.value === 'hidden' ? 'Show' : 'Hide'}</Tooltip>
        </TooltipTrigger>
    )
}
TextFieldVisibilityButton.displayName = 'TextFieldVisibilityButton'
