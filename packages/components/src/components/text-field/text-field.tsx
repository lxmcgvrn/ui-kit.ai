'use client'

import type { ComponentProps, ComponentPropsWithoutRef, ForwardedRef } from 'react'
import type { TextFieldProps as AriaTextFieldProps } from 'react-aria-components'

import { IconClipboard, IconEye, IconEyeOff, IconX } from '@tabler/icons-react'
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

/* -----------------------------------------------------------------------------
 * TextField
 * ---------------------------------------------------------------------------*/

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
    const { onChange } = props
    const [ownValue, setOwnValue] = useState(props.defaultValue ?? '')
    const value = props.value ?? ownValue

    // React Aria keeps its value to itself, and the clear and copy buttons need it.
    const setValue = useCallback(
        (newValue: string) => {
            setOwnValue(newValue)
            onChange?.(newValue)
        },
        [onChange]
    )

    const [type, setType] = useState<AriaTextFieldProps['type']>(props.type)

    const clearValue = useCallback(() => {
        setValue('')
    }, [setValue])

    const toggleVisibility = useCallback(() => {
        setType((c) => (c === 'password' ? 'text' : 'password'))
    }, [])

    const copyValue = useCallback(() => {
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
                    isDisabled: props.isDisabled === true || props.isReadOnly,
                    onPress: clearValue,
                },
                copy: {
                    onPress: copyValue,
                },
                visibility: {
                    onPress: toggleVisibility,
                    value: type === 'password' ? 'hidden' : 'visible',
                },
            },
        }
    }, [props.isDisabled, props.isReadOnly, clearValue, copyValue, toggleVisibility, type])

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
                onChange={setValue}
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

/* -----------------------------------------------------------------------------
 * TextFieldClearButton
 * ---------------------------------------------------------------------------*/

export interface TextFieldClearButtonProps extends ComponentProps<typeof FieldButton> {}

/**
 * {@linkcode TextFieldClearButton} clears a {@linkcode TextField}.
 */
export function TextFieldClearButton(props: TextFieldClearButtonProps) {
    return (
        <TooltipTrigger delay={0}>
            <FieldButton
                aria-label='Clear'
                {...props}
                className={(renderProps) =>
                    twMerge(
                        'transition-opacity',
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
TextFieldClearButton.displayName = 'TextFieldClearButton'

/* -----------------------------------------------------------------------------
 * TextFieldCopyButton
 * ---------------------------------------------------------------------------*/

export interface TextFieldCopyButtonProps extends ComponentProps<typeof FieldButton> {}

/**
 * {@linkcode TextFieldCopyButton} copies a {@linkcode TextField}'s value.
 */
export function TextFieldCopyButton(props: TextFieldCopyButtonProps) {
    return (
        <TooltipTrigger delay={0}>
            <FieldButton
                aria-label='Copy to clipboard'
                {...props}
                slot='copy'
            >
                <IconClipboard aria-hidden />
            </FieldButton>

            <Tooltip placement='top'>Copy to clipboard</Tooltip>
        </TooltipTrigger>
    )
}
TextFieldCopyButton.displayName = 'TextFieldCopyButton'

/* -----------------------------------------------------------------------------
 * TextFieldVisibilityButton
 * ---------------------------------------------------------------------------*/

export interface TextFieldVisibilityButtonProps extends ComponentProps<typeof FieldButton> {}

/**
 * {@linkcode TextFieldVisibilityButton} shows or hides a {@linkcode TextField}'s value, such as a password.
 */
export function TextFieldVisibilityButton(props: TextFieldVisibilityButtonProps) {
    const context = useSlottedContext(FieldButtonContext, 'visibility')
    const isHidden = context?.value === 'hidden'
    const label = isHidden ? 'Show' : 'Hide'

    return (
        <TooltipTrigger delay={0}>
            <FieldButton
                aria-label={label}
                {...props}
                slot='visibility'
            >
                {isHidden ? <IconEyeOff aria-hidden /> : <IconEye aria-hidden />}
            </FieldButton>

            <Tooltip placement='top'>{label}</Tooltip>
        </TooltipTrigger>
    )
}
TextFieldVisibilityButton.displayName = 'TextFieldVisibilityButton'
