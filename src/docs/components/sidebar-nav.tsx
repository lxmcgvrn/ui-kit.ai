'use client'

import type { Category } from '@/lib/categories'
import type { Page } from '@/lib/pages'
import type { Key as RACKey } from 'react-aria-components'

import { CATEGORIES, categoryLabel } from '@/lib/categories'
import { Separator, ToggleButton, ToggleButtonGroup, Tree, TreeItem } from '@ui-kit.ai/components'
import { LucideArrowDownAZ, LucideChartBar } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

type View = 'alphabetical' | 'category'

/** The guides on their own, then every component, grouped or A–Z. */
export function SidebarNav({ pages }: { pages: Page[] }) {
  const pathname = usePathname()
  const [view, setView] = useState<View>('category')
  const guides = pages.filter((page) => page.category == null)
  const components = pages.filter((page) => page.category != null)

  const onViewChange = (keys: Set<RACKey>) => {
    const [next] = keys
    if (next === 'alphabetical' || next === 'category') setView(next)
  }

  return (
    <>
      <Tree aria-label='Guides'>
        {guides.map((page) => (
          <PageItem
            key={page.href}
            page={page}
            pathname={pathname}
          />
        ))}
      </Tree>

      <Separator />

      <div className='flex flex-col gap-2'>
        {/* Pinned while the list scrolls under it. */}
        <div className='bg-base sticky -top-3 z-10 flex items-center justify-between gap-2 pt-3 pb-1'>
          <p className='text-hi-contrast text-sm font-medium'>Components</p>
          <ToggleButtonGroup
            aria-label='Order components'
            disallowEmptySelection
            onSelectionChange={onViewChange}
            selectedKeys={[view]}
          >
            <ToggleButton
              aria-label='By category'
              id='category'
              isIcon
            >
              <LucideChartBar />
            </ToggleButton>
            <ToggleButton
              aria-label='Alphabetical'
              id='alphabetical'
              isIcon
            >
              <LucideArrowDownAZ />
            </ToggleButton>
          </ToggleButtonGroup>
        </div>

        {view === 'category' ? (
          <CategoryTree
            pages={components}
            pathname={pathname}
          />
        ) : (
          <AlphabeticalTree
            pages={components}
            pathname={pathname}
          />
        )}
      </div>
    </>
  )
}

/** Every component A–Z, each tagged with its category, like Spotify's library. */
function AlphabeticalTree({ pages, pathname }: { pages: Page[]; pathname: string }) {
  const sorted = [...pages].sort((a, b) => a.title.localeCompare(b.title))

  return (
    <Tree aria-label='Components, A to Z'>
      {sorted.map((page) => (
        <PageItem
          category={page.category}
          key={page.href}
          page={page}
          pathname={pathname}
        />
      ))}
    </Tree>
  )
}

/** Collapsible categories; the one holding the current page starts open. */
function CategoryTree({ pages, pathname }: { pages: Page[]; pathname: string }) {
  const current = pages.find((page) => page.href === pathname)?.category
  const [expanded, setExpanded] = useState<Set<RACKey>>(() => new Set(current == null ? [] : [current]))

  /* A navigation from elsewhere — search, say — still reveals the new page. */
  useEffect(() => {
    if (current != null) setExpanded((open) => new Set([...open, current]))
  }, [current])

  const toggle = (category: Category) => {
    setExpanded((open) => {
      const next = new Set(open)
      if (!next.delete(category)) next.add(category)

      return next
    })
  }

  return (
    <Tree
      aria-label='Components by category'
      expandedKeys={expanded}
      expandIconPosition='right'
      onExpandedChange={setExpanded}
    >
      {CATEGORIES.map(({ id, label }) => (
        <TreeItem
          id={id}
          key={id}
          onAction={() => {
            toggle(id)
          }}
          textValue={label}
          title={label}
        >
          {pages
            .filter((page) => page.category === id)
            .map((page) => (
              <PageItem
                key={page.href}
                page={page}
                pathname={pathname}
              />
            ))}
        </TreeItem>
      ))}
    </Tree>
  )
}

/** One page's row; pass `category` to show it after the title. */
function PageItem({ category, page, pathname }: { category?: Category; page: Page; pathname: string }) {
  return (
    <TreeItem
      {...{ 'data-current': page.href === pathname || undefined }}
      href={page.href}
      id={page.href}
      textValue={page.title}
      title={
        category == null ? (
          page.title
        ) : (
          <>
            {page.title}
            <span className='text-lo-contrast'> · {categoryLabel(category)}</span>
          </>
        )
      }
    />
  )
}
