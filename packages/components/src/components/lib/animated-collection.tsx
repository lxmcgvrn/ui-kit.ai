import type { HTMLMotionProps } from 'motion/react'
import type { ComponentProps, ReactNode } from 'react'
import type { CollectionRenderer as RACCollectionRenderer } from 'react-aria-components'

import { AnimatePresence, motion, MotionConfig, useIsPresent } from 'motion/react'
import { cloneElement } from 'react'
import {
  CollectionRendererContext as RACCollectionRendererContext,
  DefaultCollectionRenderer as RACDefaultCollectionRenderer,
} from 'react-aria-components'

import { FADE, TRANSITION } from './motion'

export interface AnimatedListProps {
  /** Keyed {@link AnimatedItem}s, or elements that render one at their root. */
  children: ReactNode
}

/**
 * Keeps an item that leaves on screen until its exit ends, inert meanwhile.
 * @remarks Give the list `position: relative`.
 */
export function AnimatedList({ children }: AnimatedListProps) {
  // `popLayout` lifts a leaving item out of the flow, so the rest close up at once.
  return (
    <MotionConfig
      reducedMotion='user'
      transition={TRANSITION}
    >
      <AnimatePresence
        initial={false}
        mode='popLayout'
      >
        {children}
      </AnimatePresence>
    </MotionConfig>
  )
}
AnimatedList.displayName = 'AnimatedList'

/**
 * Fades in and out, and slides into place, within an {@link AnimatedList}.
 * @remarks Pass `layout` to animate size too, with any border radius set inline.
 */
export function AnimatedItem(props: HTMLMotionProps<'div'>) {
  const isPresent = useIsPresent()

  // Motion makes a leaving item inert. `aria-hidden` hides it from older tools too.
  return (
    <motion.div
      {...FADE}
      layout='position'
      {...props}
      aria-hidden={!isPresent || props['aria-hidden']}
    />
  )
}
AnimatedItem.displayName = 'AnimatedItem'

type CollectionRootProps = ComponentProps<RACCollectionRenderer['CollectionRoot']>

function AnimatedCollectionRoot({ collection }: CollectionRootProps) {
  return (
    <AnimatedList>
      {Array.from(collection, (node) => (node.render == null ? null : cloneElement(node.render(node), { key: node.key })))}
    </AnimatedList>
  )
}
AnimatedCollectionRoot.displayName = 'AnimatedCollectionRoot'

const ANIMATED_RENDERER: RACCollectionRenderer = { ...RACDefaultCollectionRenderer, CollectionRoot: AnimatedCollectionRoot }

export interface AnimatedCollectionProps {
  children: ReactNode
}

/**
 * Renders the React Aria collection inside it as an {@link AnimatedList}.
 * @remarks Pair with {@link renderAnimatedItem}. Give the list `position: relative`.
 */
export function AnimatedCollection({ children }: AnimatedCollectionProps) {
  return <RACCollectionRendererContext value={ANIMATED_RENDERER}>{children}</RACCollectionRendererContext>
}
AnimatedCollection.displayName = 'AnimatedCollection'

/** Pass as an item's `render` prop, to render it as an {@link AnimatedItem}. */
export function renderAnimatedItem(props: ComponentProps<'div'>) {
  return <AnimatedItem {...(props as HTMLMotionProps<'div'>)} />
}
