import type { ComponentProps, ReactNode, Ref } from 'react'
import type { CollectionRenderer as RACCollectionRenderer } from 'react-aria-components'

import { useCallback } from 'react'
import {
  CollectionRendererContext as RACCollectionRendererContext,
  DefaultCollectionRenderer as RACDefaultCollectionRenderer,
} from 'react-aria-components'

import { setRef } from './set-ref'
import { TransitionGroup } from './transition-group'

export interface AnimatedCollectionProps {
  children: ReactNode
}

/**
 * Marks items of the React Aria collection inside it as they enter and exit.
 * @remarks Style items with `entering:` and `exiting:`, as in a {@link TransitionGroup}.
 */
export function AnimatedCollection({ children }: AnimatedCollectionProps) {
  return <RACCollectionRendererContext value={ANIMATED_RENDERER}>{children}</RACCollectionRendererContext>
}
AnimatedCollection.displayName = 'AnimatedCollection'

type CollectionRootProps = ComponentProps<RACCollectionRenderer['CollectionRoot']>

function AnimatedCollectionRoot({ collection }: CollectionRootProps) {
  return (
    <TransitionGroup>
      {Array.from(collection, (node) => (
        <AnimatedNode
          key={node.key}
          node={node}
        />
      ))}
    </TransitionGroup>
  )
}
AnimatedCollectionRoot.displayName = 'AnimatedCollectionRoot'

const ANIMATED_RENDERER: RACCollectionRenderer = { ...RACDefaultCollectionRenderer, CollectionRoot: AnimatedCollectionRoot }

type CollectionNode = CollectionRootProps['collection'] extends Iterable<infer N> ? N : never

interface AnimatedNodeProps {
  node: CollectionNode

  /** `TransitionGroup` measures the item through it. */
  ref?: Ref<Element>
}

/** Renders an item with the attributes `TransitionGroup` adds to it. */
function AnimatedNode({ node, ref, ...props }: AnimatedNodeProps) {
  const nodeProps = node.props as undefined | { ref?: Ref<Element> }
  const nodeRef = nodeProps?.ref

  const mergedRef = useCallback(
    (element: Element | null) => {
      setRef(ref, element)
      setRef(nodeRef, element)
    },
    [ref, nodeRef]
  )

  if (node.render == null) return null
  // React Aria builds an item from its node's props, so the attributes go there.
  const itemProps = { ...nodeProps, ...props, ref: mergedRef }
  // eslint-disable-next-line react-hooks/refs -- React Aria attaches the ref, as JSX does.
  return node.render(Object.create(node, { props: { value: itemProps } }) as CollectionNode)
}
AnimatedNode.displayName = 'AnimatedNode'
