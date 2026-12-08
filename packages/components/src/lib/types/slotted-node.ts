import type { HTMLAttributes, ReactElement, ReactNode } from 'react'

import { Children, cloneElement, isValidElement } from 'react'
import { twMerge } from 'tailwind-merge'

/** The `data-slot` value for an element before or after a component's text. */
export enum Slot {
  LEFT = 'slot-left',
  RIGHT = 'slot-right',
}

/** An element, such as an icon, placed before or after a component's text. */
export type SlotNode = ReactElement<SlotNodeProps>

export type SlotNodeProps = HTMLAttributes<HTMLElement> & Record<`data-${string}`, unknown>

/** Clones `node` with `props`, merging the classes so the node's own win. */
export function renderSlot(node: SlotNode | undefined, props: SlotNodeProps) {
  if (!node) return null

  const { className: slotClassName, ...slotProps } = props

  return cloneElement(node, {
    ...slotProps,
    className: twMerge(slotClassName, node.props.className),
  })
}

/**
 * Marks each side holding an icon: a slot, or an element beside text.
 * @remarks Style the sides with `data-icon-left:` and `data-icon-right:`.
 */
export function getIconSideProps({ children, slotLeft, slotRight }: IconSideOptions) {
  const nodes = typeof children === 'function' ? [] : Children.toArray(children as ReactNode)
  const hasText = nodes.some(isText)

  return {
    'data-icon-left': slotLeft != null || (hasText && isValidElement(nodes[0])) || undefined,
    'data-icon-right': slotRight != null || (hasText && isValidElement(nodes.at(-1))) || undefined,
  }
}

interface IconSideOptions {
  children: unknown
  slotLeft?: SlotNode
  slotRight?: SlotNode
}

function isText(node: unknown) {
  return typeof node === 'string' || typeof node === 'number'
}
