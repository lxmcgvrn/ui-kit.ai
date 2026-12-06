import type { ReactElement, ReactNode, Ref } from 'react'

import { Children, isValidElement, useCallback, useLayoutEffect, useRef, useState } from 'react'

import { setRef } from './set-ref'

export interface TransitionGroupProps {
  /** Keyed elements that pass their props and `ref` to their root element. */
  children: ReactNode
}

interface Entry {
  element: ReactElement<TransitionChildProps>
  /** Arrived after the group's first render, so its `starting:` styles apply. */
  isEntering: boolean
  isExiting: boolean
  key: string
}

interface TransitionChildProps {
  ref?: Ref<Element>
}

/**
 * Marks each child `data-entering` as it arrives and `data-exiting` as it leaves.
 * @remarks A leaving child stays in place, inert, until its own transitions end.
 */
export function TransitionGroup({ children }: TransitionGroupProps) {
  const [entries, setEntries] = useState(() => toElements(children).map((element) => toEntry(element, false)))
  const [renderedChildren, setRenderedChildren] = useState(children)

  if (renderedChildren !== children) {
    setRenderedChildren(children)
    setEntries(reconcileEntries(entries, toElements(children)))
  }

  const onExited = useCallback((key: string) => {
    setEntries((current) => current.filter((entry) => entry.key !== key || !entry.isExiting))
  }, [])

  return entries.map((entry) => (
    <TransitionEntry
      entry={entry}
      key={entry.key}
      onExited={onExited}
    />
  ))
}
TransitionGroup.displayName = 'TransitionGroup'

const ENTERING_PROPS = { 'data-entering': true }

const EXITING_PROPS = { 'aria-hidden': true, 'data-exiting': true, inert: true }

interface TransitionEntryProps {
  entry: Entry
  onExited: (key: string) => void
}

function TransitionEntry({ entry, onExited }: TransitionEntryProps) {
  const { element, isEntering, isExiting, key } = entry
  const nodeRef = useRef<Element>(null)
  const childRef = element.props.ref

  const ref = useCallback(
    (node: Element | null) => {
      nodeRef.current = node
      setRef(childRef, node)
    },
    [childRef]
  )

  useLayoutEffect(() => {
    const node = nodeRef.current
    if (!isExiting || node == null) return
    // Reading animations applies the new styles first, so the exit has started.
    let isCancelled = false
    void Promise.allSettled(node.getAnimations().map(toFinished)).then(() => {
      if (!isCancelled) onExited(key)
    })
    return () => {
      isCancelled = true
    }
  }, [isExiting, key, onExited])

  const Child = element.type

  // Adds nothing it doesn't need, so the child's own props stand.
  return (
    <Child
      {...element.props}
      {...(isEntering ? ENTERING_PROPS : null)}
      {...(isExiting ? EXITING_PROPS : null)}
      ref={ref}
    />
  )
}
TransitionEntry.displayName = 'TransitionEntry'

/** Lists `elements` in order, with each leaving entry after the one it followed. */
function reconcileEntries(entries: Entry[], elements: Entry['element'][]) {
  const previous = new Map(entries.map((entry) => [entry.key, entry]))

  const result = elements.map((element) => {
    const entry = previous.get(String(element.key))
    return entry == null ? toEntry(element, true) : { ...entry, element, isExiting: false }
  })

  let anchor = -1
  for (const entry of entries) {
    const index = result.findIndex((candidate) => candidate.key === entry.key)
    if (index === -1) {
      anchor += 1
      result.splice(anchor, 0, { ...entry, isExiting: true })
    } else {
      anchor = index
    }
  }

  return result
}

function toElements(children: ReactNode) {
  return Children.toArray(children).filter(isValidElement<TransitionChildProps>)
}

function toEntry(element: Entry['element'], isEntering: boolean): Entry {
  return { element, isEntering, isExiting: false, key: String(element.key) }
}

function toFinished(animation: Animation) {
  return animation.finished
}
