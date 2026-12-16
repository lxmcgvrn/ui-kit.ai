import type { ForwardedRef, HTMLProps } from 'react'

import { twMerge } from 'tailwind-merge'

import type { Intent } from '../../types/intent'

import { renderSlot, Slot, type SlotNode } from '../../types/slotted-node'
import { tagVariants } from './tag-variants'

export type TagProps = {
    /**
     * Convey semantic meaning with color.
     */
    intent?: Intent
    /**
     * Adds an optional dashed border to the tag.
     */
    isDashed?: boolean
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

type Variant = 'default' | 'solid'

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
    slotLeft,
    slotRight,
    variant,
    ...props
}: HTMLProps<HTMLDivElement> &
    TagProps & {
        ref?: ForwardedRef<HTMLDivElement>
    }) {
    return (
        <div
            {...props}
            className={twMerge(
                tagVariants({
                    isDashed,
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
