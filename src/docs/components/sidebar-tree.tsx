'use client'

import type { Page } from '@/lib/pages'

import { Tree, TreeItem } from '@ui-kit.ai/components'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const SECTION = '/docs/components/'

/** The docs pages as a `Tree`: leading pages, then the components folder. */
export function SidebarTree({ pages }: { pages: Page[] }) {
  const pathname = usePathname()
  const isInSection = pathname.startsWith(SECTION)
  const [isExpanded, setIsExpanded] = useState(isInSection)

  /* A navigation from elsewhere — search, say — still reveals the new page. */
  useEffect(() => {
    if (isInSection) setIsExpanded(true)
  }, [isInSection])

  const item = (page: Page) => (
    <TreeItem
      {...{ 'data-current': page.href === pathname || undefined }}
      href={page.href}
      id={page.href}
      key={page.href}
      textValue={page.title}
      title={page.title}
    />
  )

  return (
    <Tree
      aria-label='Documentation'
      expandedKeys={isExpanded ? ['components'] : []}
      expandIconPosition='right'
      onExpandedChange={(keys) => {
        setIsExpanded(keys.has('components'))
      }}
    >
      {pages.filter((page) => !page.href.startsWith(SECTION)).map(item)}
      <TreeItem
        id='components'
        onAction={() => {
          setIsExpanded(!isExpanded)
        }}
        textValue='Components'
        title='Components'
      >
        {pages.filter((page) => page.href.startsWith(SECTION)).map(item)}
      </TreeItem>
    </Tree>
  )
}
