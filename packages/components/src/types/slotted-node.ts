import type { HTMLAttributes } from 'react'

import { cloneElement } from 'react'
import { twMerge } from 'tailwind-variants'

export enum Slot {
    LEFT = 'slot-left',
    RIGHT = 'slot-right',
}

/**
 * An element, such as an icon, that a component places and styles.
 */
export type SlotNode = React.JSX.Element

type SlotNodeProps = HTMLAttributes<HTMLElement> & {
    [key: `data-${string}`]: unknown
}

/**
 * Renders a slot node with the given props, merging their class names.
 */
export function renderSlot(node: SlotNode | undefined, props: SlotNodeProps) {
    if (!node) {
        return null
    }

    return cloneElement(node, {
        ...node.props,
        ...props,
        className: twMerge(node.props.className, props.className),
    })
}
