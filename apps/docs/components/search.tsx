'use client'

import type { Page } from '#lib/pages'

import {
  Autocomplete,
  Button,
  Dialog,
  DialogModal,
  DialogModalOverlay,
  EmptyState,
  Input,
  Kbd,
  ListBox,
  ListBoxItem,
  ScrollArea,
  SearchField,
} from '@ui-kit.ai/components'
import { LucideSearch } from 'lucide-react'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { useFilter } from 'react-aria-components'

const listeners = new Set<() => void>()
let isOpen = false
let index: Promise<Page[]> | undefined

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
          className='md:h-[50vh]'
          width='md'
        >
          <SearchResults />
        </Dialog>
      </DialogModal>
    </DialogModalOverlay>
  )
}

/** A page as a result row that links to it. */
function renderResult(page: Page) {
  return (
    <ListBoxItem
      description={page.description}
      href={page.href}
      id={page.href}
    >
      {page.title}
    </ListBoxItem>
  )
}

/** Matches page titles, which name the components, so the right page comes first. */
function SearchResults() {
  const [pages, setPages] = useState<null | Page[]>(null)
  const [query, setQuery] = useState('')
  const filter = useFilter({ sensitivity: 'base' })

  useEffect(() => {
    index ??= fetch('/search.json').then((response) => response.json() as Promise<Page[]>)
    void index.then(setPages)
  }, [])

  const items = (pages ?? []).filter((page) => filter.contains(page.title, query.trim()))

  return (
    <Autocomplete
      inputValue={query}
      onInputChange={setQuery}
    >
      <SearchField
        aria-label='Search'
        autoFocus
        className='border-neutral-a4 shrink-0 border-b p-2'
      >
        <Input
          icon={<LucideSearch />}
          isBorderless
          placeholder='Search the docs…'
        />
      </SearchField>

      {pages != null && items.length === 0 ? (
        <div
          className='flex flex-1'
          role='status'
        >
          <EmptyState
            body='Try another component name.'
            icon={<LucideSearch />}
            title='No results'
          />
        </div>
      ) : (
        <ScrollArea className='min-h-0 flex-1 p-2'>
          <ListBox
            aria-label='Results'
            items={items}
            onAction={() => {
              setSearchOpen(false)
            }}
          >
            {renderResult}
          </ListBox>
        </ScrollArea>
      )}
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
