'use client'

import type { Page } from '#lib/pages'

import { Collection, ListBox, ListBoxItem, ListBoxSection, ListBoxSectionHeader } from '@ui-kit.ai/components'
import { usePathname } from 'next/navigation'

const COMPONENTS = '/docs/components/'

/** Every docs page in one list: the guides, then a Components section. */
export function SidebarNav({ pages }: { pages: Page[] }) {
  const pathname = usePathname()

  return (
    <ListBox
      aria-label='Documentation'
      disallowEmptySelection
      selectedKeys={[pathname]}
      selectionMode='single'
    >
      <Collection items={pages.filter((page) => !page.href.startsWith(COMPONENTS))}>{renderPage}</Collection>
      <ListBoxSection id='components'>
        <ListBoxSectionHeader>Components</ListBoxSectionHeader>
        <Collection items={pages.filter((page) => page.href.startsWith(COMPONENTS))}>{renderPage}</Collection>
      </ListBoxSection>
    </ListBox>
  )
}

/** A page as a list row that links to it. */
function renderPage(page: Page) {
  return (
    <ListBoxItem
      href={page.href}
      id={page.href}
    >
      {page.title}
    </ListBoxItem>
  )
}
