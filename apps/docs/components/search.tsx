'use client'

import {
  Autocomplete,
  Button,
  Dialog,
  DialogModal,
  DialogModalOverlay,
  FieldGroup,
  Input,
  Kbd,
  ListBox,
  ScrollArea,
  SearchField,
} from '@ui-kit.ai/components'
import { LucideSearch } from 'lucide-react'
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { useFilter } from 'react-aria-components'

export interface SearchEntry {
  heading?: string
  href: string
  text: string
  title: string
}

const listeners = new Set<() => void>()
let isOpen = false
let index: Promise<SearchEntry[]> | undefined

/** Looks like a field; opens search. */
export function SearchButton() {
  return (
    <Button
      className='w-full justify-start'
      onPress={() => {
        setSearchOpen(true)
      }}
      slotLeft={<LucideSearch />}
      slotRight={<Kbd className='ms-auto'>⌘K</Kbd>}
      variant='secondary'
    >
      Search
    </Button>
  )
}

/** The site-wide search dialog, also opened with ⌘K. Mount it once. */
export function SearchDialog() {
  const open = useSyncExternalStore(
    subscribe,
    () => isOpen,
    () => false
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setSearchOpen(!isOpen)
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <DialogModalOverlay
      isOpen={open}
      onOpenChange={setSearchOpen}
    >
      <DialogModal>
        <Dialog
          aria-label='Search the docs'
          width='md'
        >
          <SearchResults />
        </Dialog>
      </DialogModal>
    </DialogModalOverlay>
  )
}

/** Every word must match somewhere in the page title, heading or text. */
function SearchResults() {
  const [entries, setEntries] = useState<SearchEntry[]>([])
  const [query, setQuery] = useState('')
  const filter = useFilter({ sensitivity: 'base' })

  useEffect(() => {
    index ??= fetch('/search.json').then((response) => response.json() as Promise<SearchEntry[]>)
    void index.then(setEntries)
  }, [])

  const items = useMemo(() => {
    const words = query.trim().split(/\s+/).filter(Boolean)
    const matches = entries.filter((entry) =>
      words.every((word) => filter.contains(`${entry.title} ${entry.heading ?? ''} ${entry.text}`, word))
    )

    return matches.slice(0, 50).map((entry) => ({
      children: entry.heading == null ? entry.title : `${entry.title} › ${entry.heading}`,
      description: entry.text.trim().slice(0, 140),
      href: entry.href,
      id: entry.href,
      textValue: entry.heading ?? entry.title,
    }))
  }, [entries, filter, query])

  return (
    <Autocomplete
      // Already filtered above, across the full text rather than `textValue`.
      filter={() => true}
      inputValue={query}
      onInputChange={setQuery}
    >
      <SearchField
        aria-label='Search'
        autoFocus
        className='p-2'
      >
        <FieldGroup>
          <Input
            icon={<LucideSearch />}
            isBorderless
            placeholder='Search the docs…'
          />
        </FieldGroup>
      </SearchField>
      <ScrollArea className='max-h-[60vh] p-2'>
        <ListBox
          aria-label='Results'
          items={items}
          onAction={() => {
            setSearchOpen(false)
          }}
          renderEmptyState={() => <p className='p-4 text-center text-sm'>No results</p>}
          showCheckmarkOnSelected={false}
        />
      </ScrollArea>
    </Autocomplete>
  )
}

/** Opens or closes the one search dialog, from any trigger. */
function setSearchOpen(next: boolean) {
  isOpen = next
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}
