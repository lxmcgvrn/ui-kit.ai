'use client'

import type { Page } from '@/lib/pages'

import { Tree, TreeItem } from '@ui-kit.ai/components'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const COMPONENTS = '/docs/components/'

/** Every docs page in one tree: the guides, then a folder of components. */
export function SidebarNav({ pages }: { pages: Page[] }) {
  const pathname = usePathname()
  const isOnComponent = pathname.startsWith(COMPONENTS)
  const [isExpanded, setIsExpanded] = useState(isOnComponent)

  /* A navigation from elsewhere — search, say — still reveals the new page. */
  useEffect(() => {
    if (isOnComponent) setIsExpanded(true)
  }, [isOnComponent])

  const toggle = () => {
    setIsExpanded((open) => !open)
  }

  return (
    <Tree
      aria-label='Documentation'
      expandedKeys={isExpanded ? ['components'] : []}
      expandIconPosition='right'
      onExpandedChange={(keys) => {
        setIsExpanded(keys.has('components'))
      }}
    >
      {pages
        .filter((page) => !page.href.startsWith(COMPONENTS))
        .map((page) => (
          <PageItem
            key={page.href}
            page={page}
            pathname={pathname}
          />
        ))}

      <TreeItem
        id='components'
        onAction={toggle}
        textValue='Components'
        title='Components'
      >
        {pages
          .filter((page) => page.href.startsWith(COMPONENTS))
          .map((page) => (
            <PageItem
              key={page.href}
              page={page}
              pathname={pathname}
            />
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
