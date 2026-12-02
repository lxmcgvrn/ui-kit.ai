'use client'

import type { Page } from '@/lib/pages'
import type { Key as RACKey } from 'react-aria-components'

import { CATEGORIES } from '@/lib/categories'
import { Tree, TreeItem } from '@ui-kit.ai/components'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const COMPONENTS = 'components'

/** Every docs page in one tree: guides, then components by category. */
export function SidebarNav({ pages }: { pages: Page[] }) {
  const pathname = usePathname()
  const current = pages.find((page) => page.href === pathname)?.category
  const [expanded, setExpanded] = useState<Set<RACKey>>(() => new Set(current == null ? [] : [COMPONENTS, current]))

  /* A navigation from elsewhere — search, say — still reveals the new page. */
  useEffect(() => {
    if (current != null) setExpanded((open) => new Set([...open, COMPONENTS, current]))
  }, [current])

  const toggle = (key: RACKey) => {
    setExpanded((open) => {
      const next = new Set(open)
      if (!next.delete(key)) next.add(key)

      return next
    })
  }

  return (
    <Tree
      aria-label='Documentation'
      expandedKeys={expanded}
      expandIconPosition='right'
      onExpandedChange={setExpanded}
    >
      {pages
        .filter((page) => page.category == null)
        .map((page) => (
          <PageItem
            key={page.href}
            page={page}
            pathname={pathname}
          />
        ))}

      <TreeItem
        id={COMPONENTS}
        onAction={() => {
          toggle(COMPONENTS)
        }}
        textValue='Components'
        title='Components'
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
      </TreeItem>
    </Tree>
  )
}

/** One page's row, marked when that page is on screen. */
function PageItem({ page, pathname }: { page: Page; pathname: string }) {
  return (
    <TreeItem
      {...{ 'data-current': page.href === pathname || undefined }}
      href={page.href}
      id={page.href}
      textValue={page.title}
      title={page.title}
    />
  )
}
