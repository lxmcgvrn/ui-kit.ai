'use client'

import type { ForwardedRef } from 'react'
import type {
    ButtonProps as RACButtonProps,
    LinkProps as RACLinkProps,
} from 'react-aria-components'

import { Button as RACButton, Link as RACLink } from 'react-aria-components'
import { tv, twMerge } from 'tailwind-variants'

import type { Intent } from '../../types/intent'

import { renderSlot, type SlotNode } from '../../types/slotted-node'
import { Loader } from '../loader/loader'

/* -----------------------------------------------------------------------------
 * Button
 * ---------------------------------------------------------------------------*/

export interface ButtonProps extends ButtonCommonProps, RACButtonProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLButtonElement>
}

/**
 * {@linkcode Button} performs an action when a user presses it with a mouse, by touch or with the keyboard.
 *
 * @see https://react-aria.adobe.com/Button
 */
export function Button({
    intent,
    isIcon = false,
    isPending,
    ref,
    slotLeft,
    slotRight,
    variant = 'primary',
    ...props
}: ButtonProps) {
    return (
        <RACButton
            {...props}
            className={(renderProps) =>
                twMerge(
                    buttonStyle({
                        ...renderProps,
                        isIcon,
                        variant,
                    }),
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className,
                    intent
                )
            }
            isPending={isPending}
            ref={ref}
        >
            {(renderProps) => (
                <ButtonLoadingState isPending={isPending}>
                    {renderSlot(slotLeft, {
                        'data-slot': 'slot-left',
                    })}

                    {typeof props.children === 'function'
                        ? props.children(renderProps)
                        : props.children}

                    {renderSlot(slotRight, {
                        'data-slot': 'slot-right',
                    })}
                </ButtonLoadingState>
            )}
        </RACButton>
    )
}
Button.displayName = 'Button'

const ButtonLoadingState = ({
    children,
    isPending,
}: {
    children: React.ReactNode
    isPending?: boolean
}) =>
    isPending === true ? (
        <div className='relative'>
            <div className='flex items-center gap-1.5 opacity-0'>{children}</div>
            <div className='absolute inset-0 flex items-center justify-center'>
                <Loader />
            </div>
        </div>
    ) : (
        children
    )
ButtonLoadingState.displayName = 'ButtonLoadingState'

/* -----------------------------------------------------------------------------
 * LinkButton
 * ---------------------------------------------------------------------------*/

export interface LinkButtonProps extends ButtonCommonProps, RACLinkProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLAnchorElement>
}

/**
 * {@linkcode LinkButton} is a link that looks like a {@linkcode Button}.
 */
export const LinkButton = ({
    intent,
    isIcon,
    ref,
    slotLeft,
    slotRight,
    variant,
    ...props
}: LinkButtonProps) => {
    return (
        <RACLink
            {...props}
            className={(renderProps) =>
                twMerge(
                    buttonStyle({
                        ...renderProps,
                        isIcon,
                        variant,
                    }),
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className,
                    intent
                )
            }
            ref={ref}
        >
            {(renderProps) => (
                <>
                    {renderSlot(slotLeft, {
                        'data-slot': 'slot-left',
                    })}

                    {typeof props.children === 'function'
                        ? props.children(renderProps)
                        : props.children}

                    {renderSlot(slotRight, {
                        'data-slot': 'slot-right',
                    })}
                </>
            )}
        </RACLink>
    )
}
LinkButton.displayName = 'LinkButton'

/* -----------------------------------------------------------------------------
 * Shared
 * ---------------------------------------------------------------------------*/

interface ButtonCommonProps {
    /**
     * The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color.
     */
    intent?: Intent
    /**
     * Whether the button is a square that holds only an icon. Give it an `aria-label`, as it has no
     * text to name it.
     */
    isIcon?: boolean
    /**
     * A decorative element, such as an icon, before the content, with less padding on that side.
     */
    slotLeft?: SlotNode
    /**
     * A decorative element, such as an icon, after the content, with less padding on that side.
     */
    slotRight?: SlotNode
    /**
     * How prominent the button is: `primary` for a page's main action, `secondary` for others, such
     * as Cancel, and `tertiary` for the least important, such as Learn more.
     */
    variant?: 'primary' | 'secondary' | 'tertiary'
}

const buttonStyle = tv({
    base: [
        'focus-ring rounded-sm',
        // In a FieldGroup, its ring sits inside a row's edge, and gives way to the ring of a field's box.
        'in-data-[field-group=row]:focus-visible:-outline-offset-2',
        'in-data-[field-group=field]:focus-visible:outline-0',
        'border',
        'inline-flex shrink-0 items-center justify-center gap-1.5',
        'text-center text-sm font-medium',
        'cursor-pointer',
        'transition-colors',
        'px-4 py-1.25',
        'has-data-[slot=slot-left]:pl-3',
        'has-data-[slot=slot-right]:pr-3',
        'svg-lh',
        'disabled:cursor-not-allowed',
        'disabled:opacity-50',
    ],
    defaultVariants: {
        variant: 'primary',
    },
    variants: {
        isIcon: {
            // A text button in a FieldGroup lines its text up with the fields beside it.
            false: 'in-data-field-group:px-3',
            true: 'px-2',
        },
        variant: {
            primary: [
                'text-accent',
                'shadow-xs',
                'border-field bg-primary',
                'hover:bg-primary-hover',
                'pressed:bg-primary',
            ],
            secondary: [
                'shadow-xs',
                'border-field text-lo-contrast bg-transparent',
                'hover:bg-tint',
                'pressed:bg-tint',
            ],
            tertiary: [
                'text-lo-contrast border-transparent bg-transparent',
                'hover:bg-tint',
                'pressed:bg-tint',
            ],
        },
    },
})
