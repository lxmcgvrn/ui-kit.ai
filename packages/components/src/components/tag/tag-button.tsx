'use client'

import type { ForwardedRef } from 'react'
import type { ButtonProps as RACButtonProps } from 'react-aria-components'

import { Button as RACButton } from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

import type { TagCommonProps } from './tag'
import type { Tag } from './tag'

import { renderSlot, Slot } from '../../types/slotted-node'
import { tagVariants } from './tag-variants'

export interface TagButtonProps extends RACButtonProps, TagCommonProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLButtonElement>
}

/**
 * {@linkcode TagButton} is a {@linkcode Tag} that's a button.
 */
export function TagButton({
    children,
    className,
    intent,
    isDashed,
    ref,
    slotLeft,
    slotRight,
    variant,
    ...props
}: TagButtonProps) {
    return (
        <RACButton
            {...props}
            className={(rp) =>
                twMerge(
                    tagVariants({
                        isDashed,
                        variant,
                    }),
                    intent,
                    typeof className === 'function' ? className(rp) : className
                )
            }
            ref={ref}
        >
            {(renderProps) => (
                <>
                    {renderSlot(slotLeft, {
                        'data-slot': Slot.LEFT,
                    })}
                    {typeof children === 'function' ? children(renderProps) : children}

                    {renderSlot(slotRight, {
                        'data-slot': Slot.RIGHT,
                    })}
                </>
            )}
        </RACButton>
    )
}
TagButton.displayName = 'TagButton'
