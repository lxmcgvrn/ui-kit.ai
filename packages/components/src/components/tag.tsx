import type { ForwardedRef, HTMLProps } from 'react'
import type {
    ButtonProps as RACButtonProps,
    LinkProps as RACLinkProps,
} from 'react-aria-components'

import { Button as RACButton, Link as RACLink } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import type { Intent } from '../types/intent'

import { renderSlot, Slot, type SlotNode } from '../types/slotted-node'

/**
 * Props for a `TagButton`.
 */
export type TagButtonProps = RACButtonProps &
    TagCommonProps & {
        ref?: ForwardedRef<HTMLButtonElement>
    }

/**
 * Props for a `TagLink`.
 */
export type TagLinkProps = RACLinkProps &
    TagCommonProps & {
        ref?: ForwardedRef<HTMLAnchorElement>
    }

/**
 * Props for a `Tag`.
 */
export type TagProps = Omit<HTMLProps<HTMLDivElement>, 'size'> &
    TagCommonProps & {
        ref?: ForwardedRef<HTMLDivElement>
    }

type TagCommonProps = {
    /**
     * Convey semantic meaning with color.
     */
    intent?: Intent
    /**
     * Adds an optional dashed border to the tag.
     */
    isDashed?: boolean
    /**
     * - **`sm`**: Compact, for dense rows such as table cells.
     * - **`md`**: The default.
     * - **`lg`**: Matches the height of a `Button` or field, to sit beside one.
     */
    size?: TagSize
    /**
     * A decorative node (e.g. an icon) to render on the left side of the
     * Tag. When a node is passed, the padding on the corresponding side is
     * slightly reduced to maintain visual balance.
     */
    slotLeft?: SlotNode
    /**
     * A decorative node (e.g. an icon) to render on the right side of the
     * Tag. When a node is passed, the padding on the corresponding side is
     * slightly reduced to maintain visual balance.
     */
    slotRight?: SlotNode

    /**
     * The visual appearance of the tag.
     */
    variant?: Variant
}

type TagSize = 'lg' | 'md' | 'sm'

type Variant = 'default' | 'solid'

const tagStyles = tv({
    base: [
        'text-center font-medium',
        'inline-flex shrink-0 items-center justify-center',
        'rounded-full border',
        '[&_svg]:size-3 [&_svg]:shrink-0',
        // interactivity
        '[&:is(a,button)]:hover:bg-[--bg-hover]',
        '[&:is(a,button)]:pressed:bg-[--bg-pressed]',
    ],
    defaultVariants: {
        isDashed: false,
        size: 'md',
        variant: 'default',
    },
    variants: {
        isDashed: {
            false: 'border-solid',
            true: 'border-dashed',
        },
        // A slot icon sits as far in from the side as from the top.
        size: {
            lg: [
                'h-ui-element min-w-(--height-ui-element) gap-1.5 px-3 text-sm',
                '[&:has([data-slot=slot-left])]:pl-2.5',
                '[&:has([data-slot=slot-right])]:pr-2.5',
            ],
            md: [
                'h-6 min-w-6 gap-1.5 px-3 text-sm',
                '[&:has([data-slot=slot-left])]:pl-1.5',
                '[&:has([data-slot=slot-right])]:pr-1.5',
            ],
            sm: [
                'h-5 min-w-5 gap-1 px-2 text-xs',
                '[&:has([data-slot=slot-left])]:pl-1',
                '[&:has([data-slot=slot-right])]:pr-1',
            ],
        },
        variant: {
            default: [
                'bg-tint/80 border-field text-lo-contrast',
                'hover:bg-tint',
                'pressed:bg-tint',
            ],
            solid: [
                'bg-primary border-field text-accent',
                'hover:bg-primary-hover hover:border:accent-light',
                'pressed:accent-dark pressed:border-accent-dark',
            ],
        },
    },
})

/**
 * A Tag is a presentational component used to display short snippets of
 * information, often in a group of tags.
 */
export function Tag({
    children,
    className,
    intent,
    isDashed,
    ref,
    size,
    slotLeft,
    slotRight,
    variant,
    ...props
}: TagProps) {
    return (
        <div
            {...props}
            className={twMerge(
                tagStyles({
                    isDashed,
                    size,
                    variant,
                }),
                className,
                intent
            )}
            ref={ref}
        >
            {renderSlot(slotLeft, {
                'data-slot': Slot.LEFT,
            })}
            {children}

            {renderSlot(slotRight, {
                'data-slot': Slot.RIGHT,
            })}
        </div>
    )
}
Tag.displayName = 'Tag'

/**
 * A TagButton is a button used to display short snippets of
 * information, often in a group of tags.
 */
export function TagButton({
    children,
    className,
    intent,
    isDashed,
    ref,
    size,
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
                    tagStyles({
                        isDashed,
                        size,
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

/**
 * A TagLink is a link used to display short snippets of
 * information, often in a group of tags.
 */
export const TagLink = ({
    children,
    className,
    intent,
    isDashed,
    ref,
    size,
    slotLeft,
    slotRight,
    variant,
    ...props
}: TagLinkProps) => {
    return (
        <RACLink
            {...props}
            className={(rp) =>
                twMerge(
                    tagStyles({
                        isDashed,
                        size,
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
