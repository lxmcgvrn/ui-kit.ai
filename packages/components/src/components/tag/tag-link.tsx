'use client'

import type { ForwardedRef } from 'react'
import type { LinkProps as RACLinkProps } from 'react-aria-components'

import { Link as RACLink } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import type { TagProps } from './tag'
import type { Tag } from './tag'

import { renderSlot, Slot } from '../../types/slotted-node'
import { tagVariants } from './tag-variants'

/**
 * A {@linkcode Tag} that's a link.
 */
export const TagLink = ({
    children,
    className,
    intent,
    isDashed,
    ref,
    slotLeft,
    slotRight,
    variant,
    ...props
}: RACLinkProps &
    TagProps & {
        /**
         * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
         */
        ref?: ForwardedRef<HTMLAnchorElement>
    }) => {
    return (
        <RACLink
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
        </RACLink>
    )
}
TagLink.displayName = 'TagLink'
