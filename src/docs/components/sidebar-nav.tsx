'use client'

import type { Page } from '@/lib/pages'

import { ListBox } from '@ui-kit.ai/components'
import { usePathname } from 'next/navigation'

const COMPONENTS = '/docs/components/'

/** Every docs page in one list: the guides, then a Components section. */
export function SidebarNav({ pages }: { pages: Page[] }) {
  const pathname = usePathname()

  const items = [
    ...pages.filter((page) => !page.href.startsWith(COMPONENTS)).map(toItem),
    {
      id: 'components',
      items: pages.filter((page) => page.href.startsWith(COMPONENTS)).map(toItem),
      textValue: 'Components',
    },
  ]

  return (
    <ListBox
      aria-label='Documentation'
      disallowEmptySelection
      items={items}
      selectedKeys={[pathname]}
      selectionMode='single'
      showCheckmarkOnSelected={false}
    />
  )
}

/** A page as a list row that links to it. */
function toItem(page: Page) {
  return { href: page.href, id: page.href, textValue: page.title }
}
