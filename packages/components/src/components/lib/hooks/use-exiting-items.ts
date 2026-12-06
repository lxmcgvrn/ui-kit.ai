import type { Key as RACKey } from 'react-aria-components'

import { useEffect, useState } from 'react'

/** Outlasts the exit transition, so an item unmounts once it takes no space. */
const EXIT_MS = 1000

export interface ExitingItem<T> {
  /** Arrived after the first render, so it grows in rather than mounting in place. */
  growsIn: boolean
  id: RACKey
  isExiting: boolean
  item: T
}

/**
 * Keeps each item that leaves `items` for one exit transition, in its old place.
 * @remarks Pass the same `items` object until it changes, as with any memo input.
 */
export function useExitingItems<T>(items: Iterable<T>, getId: (item: T) => RACKey): ExitingItem<T>[] {
  const [entries, setEntries] = useState(() => [...items].map((item) => toEntry(item, getId, false)))
  const [renderedItems, setRenderedItems] = useState(items)
  const exitingIds = entries.flatMap((entry) => (entry.isExiting ? [String(entry.id)] : [])).join()

  if (renderedItems !== items) {
    setRenderedItems(items)
    setEntries(reconcileEntries(entries, [...items], getId))
  }

  // Drops leaving items once they take no space. Each new exit restarts the wait.
  useEffect(() => {
    if (exitingIds === '') return
    const timeout = setTimeout(() => {
      setEntries(dropExiting)
    }, EXIT_MS)
    return () => {
      clearTimeout(timeout)
    }
  }, [exitingIds])

  return entries
}

function dropExiting<T>(entries: ExitingItem<T>[]) {
  return entries.filter((entry) => !entry.isExiting)
}

/** Lists `items` in order, with each leaving entry after the one it followed. */
function reconcileEntries<T>(entries: ExitingItem<T>[], items: T[], getId: (item: T) => RACKey) {
  const previous = new Map(entries.map((entry) => [entry.id, entry]))

  const result = items.map((item) => {
    const entry = previous.get(getId(item))
    if (entry == null) return toEntry(item, getId, true)
    return entry.item === item && !entry.isExiting ? entry : { ...entry, isExiting: false, item }
  })

  let anchor = -1
  for (const entry of entries) {
    const index = result.findIndex((candidate) => candidate.id === entry.id)
    if (index === -1) {
      anchor += 1
      result.splice(anchor, 0, entry.isExiting ? entry : { ...entry, isExiting: true })
    } else {
      anchor = index
    }
  }

  return result
}

function toEntry<T>(item: T, getId: (item: T) => RACKey, growsIn: boolean): ExitingItem<T> {
  return { growsIn, id: getId(item), isExiting: false, item }
}
